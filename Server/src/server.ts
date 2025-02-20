import express, { Request, Response } from 'express';
import { QueryResult, QueryData, QueryError } from '@supabase/supabase-js'
import {supabase} from './db';
import mqtt from 'mqtt';
import findVisitorById from "./findVisitorById";

// MQTT broker details
const brokerUrl = 'mqtt://172.20.10.5'; // Use your laptop's local IP 
const temperatureTopic = 'temperature/#';
const locationTopic = 'location/#';
const serverTopic = 'server/'; // Base topic for server-to-Pico communication

// Connect to the MQTT broker
const client = mqtt.connect(brokerUrl);

// Subscribing to the Picos
client.on('connect', () => {
    console.log('Connected to MQTT broker');
    
    // Subscribe to topics
    client.subscribe(temperatureTopic, (err) => {
        if (!err) console.log(`Subscribed to ${temperatureTopic}`);
    });
    client.subscribe(locationTopic, (err) => {
        if (!err) console.log(`Subscribed to ${locationTopic}`);
    });
});

// Function to send a message to a specific Pico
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

// Example: Send a message to Pico 1
sendToPico(1, 'Hello from the server!');

//Recieved messages
client.on('message', (topic, message) => {
    const data = JSON.parse(message.toString());
    console.log(`Received data from ${topic}:`, data);
    const parts = topic.split('/'); // Split the topic by '/'
    const picoId = parts.length > 1 ? parts[1] : null; // Get the second part (picoID)
    console.log(`picoId: ${picoId}`);
    if (topic.startsWith('temperature/')) {      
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
      const location = parseFloat(data.value); // Extract temperature and convert to number
        if (picoId != null) {
          const newpicoId2 = +picoId; // Convert picoId to a number
          

          if (!isNaN(location)) {
            checkAndAssignRole(newpicoId2, location).then(({ role}) => {
              if (role == null) {
                  console.error('Error');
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
          console.log('PicoId exists');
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
          updateOrInsertPicoZone(picoId, tableName, zoneN).then(({ data }) => {
            if (data == null) {
                console.error('Error');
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

async  function updateOrInsertPicoZone(picoId: number, tableName: string, zoneN: number): Promise<{ data: any}> {
  try {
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
          
          const { data: updatedData, error: updateError } = await supabase
              .from(tableName)
              .update({ zoneN })
              .eq('picoId', picoId);

          if (updateError) {
              throw new Error(`Error updating ${tableName}: ${updateError.message}`);
          }

          return { data: updatedData};
      }

      // Step 3: If the picoId does not exist, insert a new row
      const { data: insertedData, error: insertError } = await supabase
          .from(tableName)
          .insert([{ picoId, zoneN }]);

      if (insertError) {
          throw new Error(`Error inserting into ${tableName}: ${insertError.message}`);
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


//let date: Date = new Date(2018, 0O5, 0O5, 17, 23, 42, 11);  
//insertVisitor("dds", createdAt, createdAt, 1);

async function insertVisitor(visitorId: string, createdAt: Date, updatedAt: Date, picoId: number) {

  try {
    const response = await supabase.from('/Visitors').insert({ visitorId: visitorId, createdAt: createdAt, updatedAt: updatedAt, picoId: picoId })

    console.log('Inserted data:', response);
  } catch (error) {
    console.error('Error inserting data:', error);
  }
}

