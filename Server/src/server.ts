import express, { Request, Response } from 'express';

import { createClient, SupabaseClient } from "@supabase/supabase-js";
import { QueryResult, QueryData, QueryError } from '@supabase/supabase-js'

import mqtt from 'mqtt';
import { text } from 'body-parser';

// MQTT broker details
const brokerUrl = 'mqtt://10.16.16.59'; // Use your laptop's local IP 
const temperatureTopic = 'temperature/#';
const locationTopic = 'location/#';

const voiceTopic = 'voice/#';
const ackRequest = 'ack/#';
const serverTopic = 'server/'; // Base topic for server-to-Pico communication
const serverEmerTopic = 'alerts/'; // Base topic for server-to-Pico communication

// Connect to the MQTT broker
const client = mqtt.connect(brokerUrl);

// Subscribing to the Picos
client.on('connect', () => {
  console.log('Connected to MQTT broker');

  // Subscribe to topics
  client.subscribe(temperatureTopic, (err) => {
    if (!err) console.log(`Subscribed to ${temperatureTopic}`);
  });
  client.subscribe(voiceTopic, (err) => {
    if (!err) console.log(`Subscribed to ${voiceTopic}`);
  });
  client.subscribe(locationTopic, (err) => {
    if (!err) console.log(`Subscribed to ${locationTopic}`);
  });
  client.subscribe(ackRequest, (err) => {
    if (!err) console.log(`Subscribed to ${ackRequest}`);
  });
});



async function checkAndHandleAlerts() {
  try {
    // Fetch all rows from the table
    const { data: issues, error: fetchError } = await supabase
      .from("Issues") // Replace 'issues' with your table name
      .select('*');

    if (fetchError) {
      throw fetchError;
    }

    // Iterate through each row
    for (const issue of issues) {
      if (issue.alert === true) {
        // Update the alert column to false
        const { error: updateError } = await supabase
          .from("Issues")
          .update({ alert: false })
          .eq('issueId', issue.issueId); // Assuming 'id' is the primary key

        if (updateError) {
          console.error('Error updating alert status:', updateError);
        } else {
          console.log(`Alert handled and updated for issue ID: ${issue.id}`);
        }

        // Fetch the active environment ID
        const { data: activeEnv, error: envError } = await supabase
          .from("envSettings")
          .select('id')
          .eq('isActive', true)
          .single(); // Expecting only one active environment

        if (envError) {
          console.error('Error fetching active environment:', envError);
          continue;
        }

        if (!activeEnv) {
          console.warn('No active environment found.');
          continue;
        }

        const activeEnvId = activeEnv.id;

        // Fetch emergency settings where issueType matches EmergencySettings.id
        const { data: emergencySettings, error: emergencyError } = await supabase
          .from("EmergencySettings")
          .select('*')
          .eq('id', issue.issueType) // Ensure it matches the issue type
          .eq('envSettingsId', activeEnvId); // Ensure it belongs to the active environment


        if (emergencyError) {
          console.error('Error fetching emergency settings:', emergencyError);
          continue; // Skip to the next issue
        }

        if (emergencySettings.length === 0) {
          console.warn(`No emergency settings found for issueType: ${issue.issueType}`);
          continue;
        }

        // Return the emergency settings for the first matching record
        return {
          issueType: issue.issueType,
          zoneN: issue.zoneN,
          emergencySettings: emergencySettings[0], // Return the first matching record
        };
      }
    }
  } catch (error) {
    console.error('Error in checkAndHandleAlerts:', error);
  }
}

// Function to send a message to a specific Pico and retry until acknowledgment is received
function sendEmergencyCall(picoId: number, message: string) {
  const topic = serverEmerTopic + picoId;
  const maxRetries = 3; // Maximum number of retries
  let retryCount = 0;

  const sendMessage = () => {
    client.publish(topic, message, (err) => {
      if (err) {
        console.error(`Failed to send message to ${topic}:`, err);
      } else {
        console.log(`Message sent to ${topic}: ${message}`);
      }
    });
  };

  // Start sending the message
  sendMessage();

  // Set up an interval to retry sending the message
  const retryInterval = setInterval(() => {
    if (retryCount >= maxRetries) {
      console.error(`Max retries reached for ${topic}. Stopping.`);
      clearInterval(retryInterval);
      return;
    }

    sendMessage();
    retryCount++;

  }, 1000); // Retry every 5 seconds

  // Listen for acknowledgment
  client.on('message', (ackTopic, ackMessage) => {
    if (ackTopic === `ack/${picoId}`) {
      console.log(`Received acknowledgment from ${ackTopic}: ${ackMessage.toString()}`);
      clearInterval(retryInterval); // Stop retrying
    }
  });
}

function sendToPico(picoId: number, message: string) {
  const topic = serverTopic + picoId;
  client.publish(topic, message, (err) => {
    if (err) {
      console.error(`Failed to send message to ${topic}:`, err);
    } else {
      console.log(`Message sent to ${topic}: ${message}`);
    }
  });
}

const fs = require('fs');
const { setTimeout } = require('timers');

let audioChunks: Record<number, Buffer> = {}; // Stores received audio chunks
let expectedPackets: number | null = null; // Number of expected packets (set when END packet is received)
let receivedPackets = 0;
let audioProcessing = false;
let missingPackets: Set<number> = new Set(); // Tracks missing packet IDs
let retransmissionTimeout: NodeJS.Timeout | null = null;

const { Pool } = require('pg');

const pool = new Pool({
  user: 'your_user',
  host: 'localhost',
  database: 'your_database',
  password: 'your_password',
  port: 5432,
});

// Function to request missing packets from the Pico
const requestMissingPackets = (picoId: number) => {
  if (missingPackets.size > 0) {
      const missingPacketList = [...missingPackets].join(",");
      console.log(`🚨 Requesting missing packets from Pico ${picoId}: ${missingPacketList}`);

      client.publish(`server/${picoId}`, JSON.stringify({ missingPackets: missingPacketList }), (err) => {
          if (err) console.error(`❌ Failed to request missing packets:`, err);
      });

      // Reset timeout to check again in 2 seconds
      retransmissionTimeout = setTimeout(() => {
          checkForMissingPackets(picoId);
      }, 2000);
  }
};

// Function to check if all packets have arrived, otherwise request retransmission
const checkForMissingPackets = (picoId: number) => {
  if (expectedPackets !== null) {
      missingPackets = new Set([...Array(expectedPackets).keys()].filter(id => !(id in audioChunks)));

      if (missingPackets.size > 0) {
          requestMissingPackets(picoId);
      } else {
          console.log("✅ All packets received! Sending ACK...");
          sendAckToPico(picoId);
          reconstructAudioFile();
          uploadAudioToSupabase();
      }
  }
};

// Function to send ACK to Pico
const sendAckToPico = (picoId: number) => {
  client.publish(`ack/${picoId}`, "ACK", (err) => {
      if (err) console.error(`❌ Failed to send ACK to Pico ${picoId}:`, err);
      else console.log(`✅ ACK sent to Pico ${picoId}`);
  });
};

const supabase = createClient(
  "https://bbwpilnshzkzfndzjazh.supabase.co",
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJid3BpbG5zaHpremZuZHpqYXpoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Mzc4MzcyNzgsImV4cCI6MjA1MzQxMzI3OH0.ICigHRnwp7aD25rB4PRKmRk7b0CE1Ns1Yw5iznA3Dqc",
  { auth: { persistSession: false } }
);


async function uploadAudioToSupabase() {
  const filePath = "received_audio.raw"; // Path to the audio file
  const fileName = `audio_${Date.now()}.wav`; // Generate a unique name
  const fileStream = fs.createReadStream(filePath); // Stream the file

  const { data, error } = await supabase.storage
    .from('voice') // Bucket name
    .upload(fileName, fileStream, {
      contentType: 'audio/wav', // Set the correct MIME type
      duplex: "half", // Required in Node.js 18+ for streaming requests
    });

  if (error) {
    console.error("Supabase Storage Upload Error:", error);
    return;
  }

  console.log("Uploaded Audio URL:", data.path);

  // Save the file URL in the database
  const fileUrl = `https://your-supabase-url.supabase.co/storage/v1/object/public/audio-files/${data.path}`;
  await supabase.from('audio_files').insert([{ filename: fileName, file_url: fileUrl }]);

  console.log("Saved file URL in database:", fileUrl);

  // Reset the counters after saving
  receivedPackets = 0;  // ✅ Reset packet count
  audioChunks = {};      // ✅ Clear stored packets
}



const reconstructAudioFile = () => {
  console.log("✅ Starting audio reconstruction...");

    if (expectedPackets === null || Object.keys(audioChunks).length !== expectedPackets) {
        console.error(`❌ Incomplete file: ${Object.keys(audioChunks).length}/${expectedPackets} packets received.`);
        return;
    }

    // Sort packets in correct order
    let orderedChunks = [...Array(expectedPackets).keys()].map(id => audioChunks[id]);

    // Merge into a single buffer
    let finalAudioBuffer = Buffer.concat(orderedChunks);
    console.log(`✅ Final Audio Size: ${finalAudioBuffer.length} bytes`);

    // Save file
    fs.writeFileSync("received_audio.raw", finalAudioBuffer);
    console.log("🎵 Audio file saved as received_audio.raw");
    console.log("received_audio.raw", finalAudioBuffer);

    fs.writeFileSync("received_audio.raw", finalAudioBuffer);
    console.log("🎵 Audio file saved as received_audio.raw");
    console.log("received_audio.raw", finalAudioBuffer);
    uploadAudioToSupabase();


    // Reset for next recording
    receivedPackets = 0;
    expectedPackets = null;
    audioChunks = {};
    audioProcessing = false;

  //   if (Object.keys(audioChunks).length === 0) {
  //     console.error("❌ No packets received. Cannot reconstruct.");
  //     return;
  // }

  // // Sort packets in correct order before merging
  // let orderedChunks = Object.keys(audioChunks)
  //     .map(id => parseInt(id))
  //     .sort((a, b) => a - b)
  //     .map(id => audioChunks[id]);

  // // Merge into a single buffer
  // let finalAudioBuffer = Buffer.concat(orderedChunks);
  // console.log(`✅ Final Audio Size: ${finalAudioBuffer.length} bytes`);

  // // Save file (without WAV header)
  // fs.writeFileSync("received_audio.raw", finalAudioBuffer);
  // console.log("🎵 Audio file saved as received_audio.raw");
  // console.log("received_audio.raw", finalAudioBuffer);
  // uploadAudioToSupabase();

  // // Reset for next recording
  // receivedPackets = 0;
  // expectedPackets = null;
  // audioChunks = {};
  // audioProcessing = false;
};



const processAudioPacket = (message: string, picoId: number) => {
  try {
    const data = JSON.parse(message);

    if (typeof data.packetID === "number" && typeof data.data === "string") {
        if (data.data === "END") {
            console.log(`🛑 END packet received. Total packets expected: ${data.packetID - 1}`);

            // fs.writeFileSync("received_audio.raw", finalAudioBuffer);
  // console.log("🎵 Audio file saved as received_audio.raw");
  // console.log("received_audio.raw", finalAudioBuffer);
     uploadAudioToSupabase();

  
            expectedPackets = data.packetID - 1; // Set expected packet count
            checkForMissingPackets(picoId); // Start missing packet check
            return;
        }

        // Store packet only if not already received
        if (!audioChunks[data.packetID]) {
            audioChunks[data.packetID] = Buffer.from(data.data, 'base64');
            receivedPackets++;
            missingPackets.delete(data.packetID); // Mark as received
        }

        console.log(`📦 Received Packet ${data.packetID}, Total: ${receivedPackets}/${expectedPackets ?? "???"}`);

        // Reset the timeout on every new packet received
        if (retransmissionTimeout) clearTimeout(retransmissionTimeout);
        retransmissionTimeout = setTimeout(() => {
            checkForMissingPackets(picoId);
        }, 2000);
    } else {
        console.error("❌ Invalid packet format:", data);
    }
} catch (err) {
    console.error("❌ JSON Parse Error:", err);
}


// try {
//   const data = JSON.parse(message);

//   if (typeof data.packetID === "number" && typeof data.data === "string") {
//       if (data.data === "END") {
//           console.log(`🛑 END packet received. Packing received packets...`);
//           reconstructAudioFile();
//           return;
//       }

//       // Store received packet
//       audioChunks[data.packetID] = Buffer.from(data.data, 'base64');
//       console.log(``);
//       receivedPackets++;

//       console.log(`📦 Received Packet ${data.packetID}, Total: ${receivedPackets}`);
//   } else {
//       console.error("❌ Invalid packet format:", data);
//   }
// } catch (err) {
//   console.error("❌ JSON Parse Error:", err);
// }
};



//Recieved messages
client.on('message', async (topic, message) => {
  //const data = JSON.parse(message.toString());
  //console.log(`Received data from ${topic}:`, data);
  const parts = topic.split('/'); // Split the topic by '/'
  const picoId = parts.length > 1 ? parts[1] : null; // Get the second part (picoID)
  console.log(`picoId: ${picoId}`);

  const alert = await checkAndHandleAlerts();
  if (alert?.emergencySettings.message !== undefined) {
    //Read message and send to pico
    const message1 = alert?.emergencySettings.message;
    // covert the zone number into the zone name
    const zoneName = alert?.zoneN;
    // sound true or false 
    const sound = alert?.emergencySettings.soundOn;
    //colours for the lights and if on or off
    const light = alert?.emergencySettings.lightOn;
    const colour = alert?.emergencySettings.colour;

    const reciever = alert?.emergencySettings.receiver; //Not Staff or Staff

    sendEmergencyCall(1, `Emergency|${message1}|${zoneName}|${sound}|${light}|${colour}|${reciever}`);
    sendEmergencyCall(1, `Alert|${reciever}`);
  };


  if (topic.startsWith('temperature/')) {
    const data = JSON.parse(message.toString());
    console.log(`Received data from ${topic}:`, data);
    if (picoId != null) {
      const newpicoId = +picoId; // Convert picoId to a number
      const temperature = parseFloat(data.value); // Extract temperature and convert to number

      if (!isNaN(temperature)) {
        insertTemperature(newpicoId, temperature); // Call the insertTemperature function
      } else {
        console.error('Invalid temperature value:', data.value);
      }
    } else {
      console.error('Invalid picoId:', picoId);
    }

    console.log(`Temperature from ${topic}: ${data.value}`);

  }

  else if (topic.startsWith('location/')) {
    const data = JSON.parse(message.toString());
    console.log(`Received data from ${topic}:`, data);
    const location = parseFloat(data.value);

    if (picoId != null) {
      const newpicoId2 = +picoId; // Convert picoId to a number

      if (!isNaN(location)) {
        checkAndAssignRole(newpicoId2, location).then(({ role }) => {
          if (role == null) {
            console.error('Error no role recieved');
          } else {
            console.log('Role:', role);
          }
        });

      } else {
        console.error('Invalid location value:', data.value);
      }
    } else {
      console.error('Invalid picoId:', picoId);
    }
    console.log(`Location from ${topic}: ${location}`);
  }

  else if (topic.startsWith('ack/')) {
    console.log(`Recived ack`);
    sendToPico(1, 'All good!');
  }
  else if (topic.startsWith('voice/')) {
    const picoId = topic.split('/')[1]; // Extract Pico ID from topic
    const rawMessage = message.toString();
    console.log("Raw received message:", rawMessage);

    try {
        processAudioPacket(rawMessage, parseInt(picoId));
    } catch (err) {
        console.error("Error processing audio packet:", err);
    }
    // const rawMessage = message.toString();
    // console.log("Raw received message:", rawMessage);

    // try {
    //     processAudioPacket(rawMessage);
    // } catch (err) {
    //     console.error("Error processing audio packet:", err);
    // }
}
});

checkAndAssignRole(25, 9);

async function checkAndAssignRole(picoId: number, zoneN: number): Promise<{ role: string | null }> {
  try {
    // Step 1: Check if the picoId exists in EnvData
    const { data: existingRecord, error: envError } = await supabase
      .from("EnvData")
      .select("id, role")
      .eq("picoId", picoId)
      .single();

    if (envError && envError.code !== "PGRST116") {
      throw new Error(`Error fetching EnvData: ${envError.message}`);
    }

    // Step 2: If the picoId exists, update zoneN and log movement
    if (existingRecord) {
      console.log(`✅ PicoId ${picoId} found in EnvData. Updating zoneN.`);

      await supabase
        .from("EnvData")
        .update({ zoneN })
        .eq("id", existingRecord.id);

      // Ensure the movement is recorded
      const { error: movementError } = await supabase
        .from("Movements")
        .insert([{ picoId, zoneN }]);

      if (movementError) {
        throw new Error(`Error inserting into Movements: ${movementError.message}`);
      }

      console.log(`✅ Movement recorded for PicoId ${picoId} in zone ${zoneN}`);

      return { role: existingRecord.role };
    }

    // Step 3: If picoId is NOT in EnvData, create a new entity
    return await createNewEntityForPico(picoId, zoneN);

  } catch (err) {
    console.error("❌ Error in checkAndAssignRole:", err);
    return { role: null };
  }
}

async function createNewEntityForPico(picoId: number, zoneN: number): Promise<{ role: string | null }> {
  try {
    console.log(`🔍 Searching for active environment...`);

    // Step 1: Find the active environment
    const { data: activeEnv, error: activeEnvError } = await supabase
      .from("envSettings")
      .select("id, entityTypes")
      .eq("isActive", true)
      .single();

    if (activeEnvError) {
      throw new Error(`Error fetching active environment: ${activeEnvError.message}`);
    }

    if (!activeEnv) {
      console.warn("⚠ No active environment found.");
      return { role: null };
    }

    const envId = activeEnv.id;
    const entityTypes = activeEnv.entityTypes;

    console.log(`✅ Active environment found: ${envId}. Entity types: ${JSON.stringify(entityTypes)}`);

    // Step 2: Select the first non-"Staff" entity type
    const selectedRole = entityTypes.find((role: string) => role !== "Staff");

    if (!selectedRole) {
      console.warn("⚠ No suitable entity type found in environment settings.");
      return { role: null };
    }

    console.log(`👤 Assigning new entity as: ${selectedRole}`);

    // Step 3: Generate a new ID
    const { data: maxIdData, error: maxIdError } = await supabase
      .from("EnvData")
      .select("id")
      .order("id", { ascending: false })
      .limit(1);

    const newId = maxIdData?.[0]?.id ? maxIdData[0].id + 1 : 1;

    // Step 4: Insert new entity into EnvData
    const { error: insertError } = await supabase
      .from("EnvData")
      .insert([{ id: newId, envId, name: "Spare", surname: "Spare", role: selectedRole, picoId, zoneN }]);

    if (insertError) {
      throw new Error(`Error inserting new entity: ${insertError.message}`);
    }

    console.log(`✅ New ${selectedRole} created with ID: ${newId}`);

    // Step 5: Log movement
    // await supabase
    //   .from("Movements")
    //   .insert([{ picoId, zoneN }]);

    // Ensure the movement is recorded
    const { error: movementError } = await supabase
      .from("Movements")
      .insert([{ picoId, zoneN }]);

    if (movementError) {
      throw new Error(`Error inserting into Movements: ${movementError.message}`);
    }

    console.log(`✅ Movement recorded for PicoId ${picoId} in zone ${zoneN}`);

    return { role: selectedRole };

  } catch (err) {
    console.error("❌ Error in createNewEntityForPico:", err);
    return { role: null };
  }
}


// async function checkAndAssignRole(picoId: number, zoneN: number): Promise<{ role: string | null }> {
//   try {
//     // Step 1: Check if the picoId exists in the Picos table
//     const { data: picoData, error: picoError } = await supabase
//       .from('/Picos')
//       .select('role')
//       .eq('picoId', picoId)
//       .single();

//     if (picoError && picoError.code !== 'PGRST116') { // PGRST116 = No rows found
//       throw new Error(`Error fetching pico: ${picoError.message}`);
//     }

//     // Step 2: If the picoId exists, return its role
//     if (picoData) {
//       console.log('PicoId exists in the picos table');
//       //return { role: picoData.role};
//       let tableName = "/Visitors"
//       if (picoData.role == "visitor") {
//         tableName = "/Visitors";
//       }
//       if (picoData.role == "staff") {
//         tableName = "/Staff";
//       }
//       if (picoData.role == "luggage") {
//         tableName = "/Luggages";
//       }
//       if (picoData.role == "passenger") {
//         tableName = "/Passengers";
//       }
//       updateOrInsertPicoZone(picoId, tableName, zoneN, picoData.role).then(({ data }) => {
//         if (data == null) {
//           //console.error('Error');
//         } else {
//           console.log('Updated/Inserted data:', data);
//         }
//       });
//       return picoData.role;
//     }

//     // Step 3: If the picoId doesn't exist, add it to the Picos table with the "visitor" role
//     const { error: insertPicoError } = await supabase
//       .from('/Picos')
//       .insert([{ picoId, role: 'visitor' }]);

//     if (insertPicoError) {
//       throw new Error(`Error adding pico to Picos table: ${insertPicoError.message}`);
//     }

//     const { data: insertedData2, error: insertError2 } = await supabase
//       .from('/Movements')
//       .insert([{ role: 'visitor', picoId, zoneN }]);;


//     // Step 4: Add the picoId to the Visitors table
//     const { error: insertVisitorError } = await supabase
//       .from('/Visitors')
//       .insert([{ picoId: picoId, zoneN: zoneN }]);

//     if (insertVisitorError) {
//       throw new Error(`Error adding pico to Visitors table: ${insertVisitorError.message}`);
//     }

//     // Step 5: Return the assigned role
//     return { role: 'visitor' };
//   } catch (err) {
//     console.error('Error in checkAndAssignRole:', err);
//     return { role: null };
//   }
// }

// async function updateOrInsertPicoZone(picoId: number, tableName: string, zoneN: number, role: string): Promise<{ data: any }> {
//   try {
//     console.log('Im updating');
//     // Step 1: Check if the picoId exists in the table
//     const { data: existingData, error: fetchError } = await supabase
//       .from(tableName)
//       .select('picoId')
//       .eq('picoId', picoId)
//       .single();

//     if (fetchError && fetchError.code !== 'PGRST116') { // PGRST116 = No rows found
//       throw new Error(`Error fetching data from ${tableName}: ${fetchError.message}`);
//     }

//     // Step 2: If the picoId exists, update the zoneN
//     if (existingData) {
//       console.log('Pico Id exists in the table');
//       const { data: updatedData, error: updateError } = await supabase
//         .from(tableName)
//         .update({ zoneN })
//         .eq('picoId', picoId);

//       if (updateError) {
//         throw new Error(`Error updating ${tableName}: ${updateError.message}`);
//       }

//       console.log("Im trying to paste in the movements")

//       const { data: insertedData2, error: insertError2 } = await supabase
//         .from('/Movements')
//         .insert([{ role, picoId, zoneN }]);

//       if (insertError2) {
//         throw new Error(`FUCKING ERROR Movements: ${insertError2.message}`);
//       }
//       return { data: insertedData2 };
//     }
//     console.log('Pico Id DOES NOT exists in the table');
//     // Step 3: If the picoId does not exist, insert a new row
//     const { data: insertedData, error: insertError } = await supabase
//       .from(tableName)
//       .insert([{ picoId, zoneN }]);

//     if (insertError) {
//       throw new Error(`Error inserting into ${tableName}: ${insertError.message}`);
//     }

//     console.log("Im trying to paste in the movements")
//     const { data: insertedData2, error: insertError2 } = await supabase
//       .from('/Movements')
//       .insert([{ role, picoId, zoneN }]);

//     if (insertError2) {
//       throw new Error(`Error inserting into Movements: ${insertError2.message}`);
//     }

//     return { data: insertedData };
//   } catch (err) {
//     console.error('Error in updateOrInsertPicoZone:', err);
//     return { data: null };
//   }
// }


async function insertTemperature(zoneN: number, temp: number) {

  try {
    const { data, error } = await supabase
      .from('/Temperatures')
      .insert([{ temp: temp, zoneN: zoneN }]);

    if (error) {
      console.error("Supabase Insert Error:", error);
      return;
    }

    console.log("Inserted data:", data);
  } catch (err) {
    console.error("Network or Fetch Error:", err);
  }
}
