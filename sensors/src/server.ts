import express, { Request, Response } from 'express';
import { QueryResult, QueryData, QueryError } from '@supabase/supabase-js'
import {supabase} from './db';
import mqtt from 'mqtt';
import findVisitorById from "./findVisitorById";

// MQTT broker details
const brokerUrl = 'mqtt://172.20.10.5'; // Use your laptop's local IP 
const temperatureTopic = 'temperature/#';
const locationTopic = 'location/#';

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


//Recieved messages
client.on('message', (topic, message) => {
    const data = JSON.parse(message.toString());
    console.log(`Received data from ${topic}:`, data);

    if (topic.startsWith('temperature/')) {
        console.log(`Temperature from ${topic}: ${data.value}`);
        const picoId = data.id; // Extract Pico ID
        const temperature = parseFloat(data.value); // Extract Temperature and convert to number
        insertTemperature(picoId, temperature)

    } else if (topic.startsWith('location/')) {
        console.log(`Location from ${topic}: ${data.position}`);
        checkZone(1);
    }
});

async function checkZone(picoId: number) {
  const { data: visitor, error } = await findVisitorById(picoId);

  if (error) {
      console.error('Error:', error.message);
  } else if (visitor) {
      console.log('Visitor found:', visitor);
  } else {
      console.log('Visitor not found.');
  }
}

async function convertToLuggage(picoId: number) {
  const { data: visitor, error } = await findVisitorById(picoId);

  if (error) {
      console.error('Error:', error.message);
  } else if (visitor) {
      console.log('Visitor found:', visitor);
  } else {
      console.log('Visitor not found.');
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
insertTemperature(2, 2);
async function insertTemperature(zoneN: number,  temp: number) {

  try {
      const { data, error } = await supabase
          .from('/Temperatures')  // Correct table reference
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

