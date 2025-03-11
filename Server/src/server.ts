import express, { Request, Response } from 'express';
import { QueryResult, QueryData, QueryError } from '@supabase/supabase-js'
import {supabase} from './db';
import mqtt from 'mqtt';
import { text } from 'body-parser';

// MQTT broker details
const brokerUrl = 'mqtt://10.80.176.59'; // Use your laptop's local IP 
const temperatureTopic = 'temperature/#';
const locationTopic = 'location/#';

const voiceTopic = 'voice/#';
const ackRequest = 'ack/#';
const serverTopic = 'server/'; // Base topic for server-to-Pico communication
const serverEmerTopic = 'emergency/'; // Base topic for server-to-Pico communication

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
              // Call the Alert function
              return{
                issueType: issue.issueType,
                zoneN: issue.zoneN
              } ;         
          }
      }
  } catch (error) {
      console.error('Error in checkAndHandleAlerts:', error);
  }
}

// Function to send a message to a specific Pico
function  sendEmergency(picoId: number, message: string, type:number) {
  const topic = serverEmerTopic + picoId;
  client.publish(topic, message, (err) => {
      if (err) {
          console.error(`Failed to send message to ${topic}:`, err);
      } else {
          console.log(`Message sent to ${topic}: ${message}`);
      }
  });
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


//Recieved messages
client.on('message', async (topic, message) => {
    //const data = JSON.parse(message.toString());
    //console.log(`Received data from ${topic}:`, data);
    const parts = topic.split('/'); // Split the topic by '/'
    const picoId = parts.length > 1 ? parts[1] : null; // Get the second part (picoID)
    console.log(`picoId: ${picoId}`);
    //Read message and send to pico
    const message1 =1;
    // covert the zone number into the zone name
    const zoneName = "pico";
    // sound true or false 
    const sound = true;
    //colours for the lights and if on or off
    const light = true;
    const colour="#FF0000";
    if(light){
      const colour="#FF0000";
    }
    const reciever = "Everyone" //Not Staff or Staff
    const alert = await checkAndHandleAlerts();
    let type = 0;
    sendEmergencyCall(2, `Emergency|${message}|${zoneName}}|${sound}|${light}|${colour}|${reciever}`);
    sendEmergencyCall(1, `Staff: 1 ${alert?.zoneN}`)
    if (await alert?.issueType === "fire") {
      type = 1;
      sendEmergencyCall(2, 'Emergency| 1');
      sendEmergencyCall(1, `Staff: 1 ${alert?.zoneN}`)
    } else if (await alert?.issueType=== "security") {
      type = 2;
      sendEmergencyCall(1, 'Emergency| 2');
      sendEmergencyCall(2, `Staff: 2 ${alert?.zoneN}`)
    } else if (await alert?.issueType=== "evacuation") {
      type = 3;
      sendEmergencyCall(1, 'Emergency| 3');
      sendEmergencyCall(2, `Staff: 3 ${alert?.zoneN}`)
    } else if (await alert?.issueType=== "weather") {
      type = 4;
      sendEmergencyCall(1, 'Emergency|: 4');
      sendEmergencyCall(2, `Staff: 4 ${alert?.zoneN}`)
    } else if (await alert?.issueType=== "power") {
      type = 5;
      sendEmergencyCall(1, 'Emergency| 5');
      sendEmergencyCall(2, `Staff: 5 ${alert?.zoneN}`)
    }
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

    } else if (topic.startsWith('location/')) {
      const data = JSON.parse(message.toString());
      console.log(`Received data from ${topic}:`, data);
      const location = parseFloat(data.value); // Extract temperature and convert to number
        if (picoId != null) {
          const newpicoId2 = +picoId; // Convert picoId to a number
          

          if (!isNaN(location)) {
            checkAndAssignRole(newpicoId2, location).then(({ role}) => {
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
    else if(topic.startsWith('ack/')){
      console.log(`Recived ack`);
      sendToPico(1, 'All good!');
    }   
    else if(topic.startsWith('voice/')){
      let data = JSON.parse(message);
      console.log(`Received data from ${topic}:`, data);
      console.log(`Recived VOIIIICEEEE`);
      //sendToPico(1, 'All good!');
      if (picoId != null) {
        const newpicoId = +picoId; // Convert picoId to a number
        const voice = data.value; // Extract temperature and convert to number

        if (!isNaN(voice)) {
            //insertTemperature(newpicoId, voice); // Call the insertTemperature function
        } else {
            console.error('Invalid voice value:', data.value);
        }
    } else {
        console.error('Invalid picoId:', picoId);
    }

    console.log(`Voice from ${topic}: ${data.value}`);
    } 
});

async function checkAndAssignRole(picoId: number, zoneN: number): Promise<{ role: string | null}> {
  try {
      // Step 1: Check if the picoId exists in the Picos table
      const { data: picoData, error: picoError } = await supabase
          .from('/Picos')
          .select('role')
          .eq('picoId', picoId)
          .single();

      if (picoError && picoError.code !== 'PGRST116') { // PGRST116 = No rows found
          throw new Error(`Error fetching pico: ${picoError.message}`);
      }

      // Step 2: If the picoId exists, return its role
      if (picoData) {
          console.log('PicoId exists in the picos table');
          //return { role: picoData.role};
          let tableName = "/Visitors"
          if(picoData.role == "visitor"){
            tableName = "/Visitors";
          }
          if(picoData.role == "staff"){
            tableName = "/Staff";
          }
          if(picoData.role == "luggage"){
            tableName = "/Luggages";
          }
          if(picoData.role == "passenger"){
            tableName = "/Passengers";
          }
          updateOrInsertPicoZone(picoId, tableName, zoneN, picoData.role).then(({ data }) => {
            if (data == null) {
                //console.error('Error');
            } else {
                console.log('Updated/Inserted data:', data);
            }
        });
        return picoData.role;
      }

      // Step 3: If the picoId doesn't exist, add it to the Picos table with the "visitor" role
      const { error: insertPicoError } = await supabase
          .from('/Picos')
          .insert([{ picoId, role: 'visitor' }]);

      if (insertPicoError) {
          throw new Error(`Error adding pico to Picos table: ${insertPicoError.message}`);
      }

      const { data: insertedData2, error: insertError2 } = await supabase
          .from('/Movements')
          .insert([{role: 'visitor', picoId, zoneN }]);;


      // Step 4: Add the picoId to the Visitors table
      const { error: insertVisitorError } = await supabase
          .from('/Visitors')
          .insert([{ picoId: picoId, zoneN:zoneN }]);

      if (insertVisitorError) {
          throw new Error(`Error adding pico to Visitors table: ${insertVisitorError.message}`);
      }

      // Step 5: Return the assigned role
      return { role: 'visitor'};
  } catch (err) {
      console.error('Error in checkAndAssignRole:', err);
      return { role: null};
  }
}

async  function updateOrInsertPicoZone(picoId: number, tableName: string, zoneN: number, role: string): Promise<{ data: any}> {
  try {
    console.log('Im updating');
      // Step 1: Check if the picoId exists in the table
      const { data: existingData, error: fetchError } = await supabase
          .from(tableName)
          .select('picoId')
          .eq('picoId', picoId)
          .single();

      if (fetchError && fetchError.code !== 'PGRST116') { // PGRST116 = No rows found
          throw new Error(`Error fetching data from ${tableName}: ${fetchError.message}`);
      }

      // Step 2: If the picoId exists, update the zoneN
      if (existingData) {
          console.log('Pico Id exists in the table');  
          const { data: updatedData, error: updateError } = await supabase
              .from(tableName)
              .update({ zoneN })
              .eq('picoId', picoId);

          if (updateError) {
              throw new Error(`Error updating ${tableName}: ${updateError.message}`);
          }
          
          console.log("Im trying to paste in the movements")

          const { data: insertedData2, error: insertError2 } = await supabase
            .from('/Movements')
            .insert([{role, picoId, zoneN }]);
          
          if (insertError2) {
              throw new Error(`FUCKING ERROR Movements: ${insertError2.message}`);
          }
          return { data: insertedData2};
      }
      console.log('Pico Id DOES NOT exists in the table'); 
      // Step 3: If the picoId does not exist, insert a new row
      const { data: insertedData, error: insertError } = await supabase
          .from(tableName)
          .insert([{ picoId, zoneN }]);

      if (insertError) {
          throw new Error(`Error inserting into ${tableName}: ${insertError.message}`);
      }

      console.log("Im trying to paste in the movements")
      const { data: insertedData2, error: insertError2 } = await supabase
          .from('/Movements')
          .insert([{role, picoId, zoneN }]);

      if (insertError2) {
          throw new Error(`Error inserting into Movements: ${insertError2.message}`);
      }

      return { data: insertedData};
  } catch (err) {
      console.error('Error in updateOrInsertPicoZone:', err);
      return { data: null};
  }
}

//console.log('MQTT backend running...');

async function insertPico(Id: string) {

  try {
    const response = await supabase.from('/Picos').insert({ picoId: Id })

    console.log('Inserted data:', response);
  } catch (error) {
    console.error('Error inserting data:', error);
  }
}

//insertPico("fsfds");

async function insertLuggage(luggageId: string, passengerId: number, weight: number,  createdAt: Date, updatedAt: Date, picoId: number, xLocation: number, yLocation:number) {

  try {
    const response = await supabase.from('/Luggages').insert({ luggageId: luggageId, passengerId:  passengerId, weight: weight, createdAt: createdAt, updatedAt: updatedAt, picoId: picoId, xLocation: xLocation, yLocation: yLocation})

    console.log('Inserted data:', response);
  } catch (error) {
    console.error('Error inserting data:', error);
  }
}

//Convert to date 
const createdAt = new Date(1990, 4, 7);
const updatedAt = new Date(1990, 4, 8);

//insertLuggage("dsds",3,4,createdAt,updatedAt,11,9,5);

async function insertPassanger(passengerId: string, name: string, surname: string, flightNumber:string, createdAt:Date, updatedAt: Date, picoId: string, xLocation: number, yLocation: number) {
  try {
    const response = await supabase.from('/Passengers').insert({ passengerId: passengerId, name: name, surname: surname, flightNumber: flightNumber, createdAt: createdAt, updatedAt: updatedAt, picoId: picoId, xLocation: xLocation, yLocation:yLocation})

    console.log('Inserted data:', response);
  } catch (error) {
    console.error('Error inserting data:', error);
  }
}

async function insertStaff(staffId: string, createdAt: Date, updatedAt: Date, picoId: string, password: string, username: string, xLocation: number, yLocation:number, role: string) {

  try {
    const response = await supabase.from('/Staffs').insert({ staffId: staffId, createdAt: createdAt, updatedAt: updatedAt, picoId: picoId, password:password, username: username, xLocation: xLocation, yLocation: yLocation, role: role})

    console.log('Inserted data:', response);
  } catch (error) {
    console.error('Error inserting data:', error);
  }
}

async function insertTemperature(zoneN: number,  temp: number) {

  try {
      const { data, error } = await supabase
          .from('/Temperatures')  
          .insert([{temp: temp, zoneN: zoneN }]);

      if (error) {
          console.error("Supabase Insert Error:", error);
          return;
      }

      console.log("Inserted data:", data);
  } catch (err) {
      console.error("Network or Fetch Error:", err);
  }
}

async function insertVisitor(visitorId: string, createdAt: Date, updatedAt: Date, picoId: number) {

  try {
    const response = await supabase.from('/Visitors').insert({ visitorId: visitorId, createdAt: createdAt, updatedAt: updatedAt, picoId: picoId })

    console.log('Inserted data:', response);
  } catch (error) {
    console.error('Error inserting data:', error);
  }
}

