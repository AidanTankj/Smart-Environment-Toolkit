#include <Arduino.h>
#include "WiFi.h"
#include <PubSubClient.h>

// Wi-Fi credentials
const char* ssid = "iPhone Danylo XR"; // xD it worked only with iPhone XR for me
const char* password = "11301729";

// MQTT broker details
const char* mqttServer = "172.20.10.5"; // My laptops local IP
const int mqttPort = 1883;

// Pico ID
const String picoID = "1";

WiFiClient wifiClient;
PubSubClient mqttClient(wifiClient);

// Server topic
const String serverTopic = "server/" + picoID;

void connectToWiFi() {
    WiFi.mode(WIFI_STA);
    Serial.print("Connecting to Wi-Fi...");
    WiFi.begin(ssid, password);
    while (WiFi.status() != WL_CONNECTED) {
        delay(1000);
        Serial.print(".");
    }
    Serial.println("\nConnected to Wi-Fi");
}

void connectToMQTT() {
    // Connect to MQTT broker
    mqttClient.setServer(mqttServer, mqttPort);
    mqttClient.setKeepAlive(60); // Set keep-alive to 60 seconds
    if (mqttClient.connect("pico-client")) {
        Serial.println("Connected to MQTT broker");
        //Subscribe to server topics
        mqttClient.subscribe(serverTopic.c_str());
        Serial.println("Subscribed to: " + serverTopic);
    } else {
        Serial.println("Failed to connect to MQTT broker");
        Serial.println("State: " + String(mqttClient.state()));
    }
}

void sendData(String topic, String value) {
    if (mqttClient.connected()) {
        String jsonPayload = "{\"id\": \"" + picoID + "\", \"value\": \"" + value + "\"}";
        mqttClient.publish(topic.c_str(), jsonPayload.c_str());
        Serial.println("Data sent: " + jsonPayload);
    } else {
        Serial.println("MQTT not connected");
    }
}


// Callback function to handle incoming messages
void callback(char* topic, byte* payload, unsigned int length) {
  String message;
  for (int i = 0; i < length; i++) {
      message += (char)payload[i];
  }
  Serial.println("Message received on topic: " + String(topic));
  Serial.println("Message: " + message);

  // Add logic to handle the message (e.g., turn on/off an LED, etc.)
}

void setup() {
    Serial.begin(115200);
    WiFi.mode(WIFI_STA);
    // Connect to Wi-Fi
    WiFi.begin(ssid, password);
    while (WiFi.status() != WL_CONNECTED) {
        delay(1000);
        Serial.println("Connecting to WiFi...");
    }
    Serial.println("Connected to WiFi");

    // Connect to MQTT broker
    mqttClient.setServer(mqttServer, mqttPort);
    mqttClient.setKeepAlive(60); // Set keep-alive to 60 seconds
    mqttClient.setCallback(callback); // Set the callback function
    if (mqttClient.connect("pico-client")) {
        Serial.println("Connected to MQTT broker");
        // Subscribe to the server topic
        mqttClient.subscribe(serverTopic.c_str());
        Serial.println("Subscribed to: " + serverTopic);
    } else {
        Serial.println("Failed to connect to MQTT broker");
        Serial.println("State: " + String(mqttClient.state()));
    }

    // Need to add logic of reading location
}


void loop() {
  if (!mqttClient.connected()) {
      Serial.println("Reconnecting to MQTT broker...");
      if (mqttClient.connect("pico-client")) {
          Serial.println("Reconnected to MQTT broker");
          // Resubscribe to the server topic
          mqttClient.subscribe(serverTopic.c_str());
      } else {
          Serial.println("Failed to reconnect to MQTT broker");
          Serial.println("State: " + String(mqttClient.state()));
      }
  }
  mqttClient.loop(); // Maintain MQTT connection
  sendData("temperature/" + picoID, String(97));
  delay(2000); // Send data every 2 seconds (adjust as needed)
}