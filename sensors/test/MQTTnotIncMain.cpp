#include <Arduino.h>
#include <Adafruit_SSD1306.h>
#include <Adafruit_GFX.h>
#include <Adafruit_NeoPixel.h>
#include <PubSubClient.h>
#include "bme68xLibrary.h"
#include "WiFi.h"

#include "Display.h"
#include "Buzzer.h"
#include "ClimateSensor.h"

#include "Location.h"
#include "light&Sound.h"
#include "MQTTConnection.h"


// Wi-Fi credentials
const char* ssid = "Phone"; // xD it worked only with iPhone XR for me
const char* password = "abcdefgh";
WiFiClient wifiClient;

// Pico ID
const String picoID = "1";

String type = "Passenger";

// MQTT broker details
const char* mqttServer = "192.168.206.59"; // My laptops local IP
const int mqttPort = 1883;

String tempTopic = "temperature/";
String locationTopic = "location/";
const String serverTopic = "server/" + picoID;
const char* picoClient = "pico-client-1";
MQTT mqttClient((char*)mqttServer, mqttPort, serverTopic, wifiClient, (char*)picoClient);

// Display
Display display;

// Climate sensor
ClimateSensor climate;

// Instance of the LED strip
Adafruit_NeoPixel strip(NUM_PIXELS, PIN_WS2812B, NEO_GRB + NEO_KHZ800);

// Buzzer
Buzzer buzzer = Buzzer();
int notThere = 0;
int buzzerTone = 800;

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

// void sendData(String topic, String value) {
//     if (mqttClient.connected()) {
//         String jsonPayload = "{\"id\": \"" + picoID + "\", \"value\": \"" + value + "\"}";
//         mqttClient.publish(topic.c_str(), jsonPayload.c_str());
//         Serial.println("Data sent: " + jsonPayload);
//     } else {
//         Serial.println("MQTT not connected");
//     }
// }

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

// void connectToMQTT() {
//     // Connect to MQTT broker
//     mqttClient.setServer(mqttServer, mqttPort);
//     mqttClient.setKeepAlive(60); // Set keep-alive to 60 seconds
//     mqttClient.setCallback(callback);
//     if (mqttClient.connect("pico-client")) {
//         Serial.println("Connected to MQTT broker");
//         //Subscribe to server topics
//         mqttClient.subscribe(serverTopic.c_str());
//         Serial.println("Subscribed to: " + serverTopic);
//     } else {
//         Serial.println("Failed to connect to MQTT broker");
//         Serial.println("State: " + String(mqttClient.state()));
//     }
// }

void loop() {
    //Maintaining connection
    mqttClient.maintainConnection();
    // if (!mqttClient.connected()) {
    //     Serial.println("Reconnecting to MQTT broker...");
    //     if (mqttClient.connect("pico-client-3")) {
    //         Serial.println("Reconnected to MQTT broker");
    //     } else {
    //         Serial.println("Failed to reconnect to MQTT broker");
    //         Serial.println("State: " + String(mqttClient.state()));
    //     }
    // }
    // mqttClient.loop(); // Maintain MQTT connection
    mqttClient.connectToMQTT(callback); // not sure why this is needed?

    /*
       Climate Values 
    */
     
    // double tempData = climate.getTemperature();      // Reading climate values
    // String tempDataStr = String(tempData);          // int to string

    // sendData("temperature/" + picoID, String(tempData));  // Sending temperature data

    /*
        Location data
    */

    Serial.println("Calculating zone...");
    int zone = Location::calculatePosition(); // Assuming 1 - check in area, 2 - security, 3 - boarding
    String zoneStr = String(zone);  // Convert zone to string
    Serial.println("Zone: " + zoneStr);
    display.prepare();
    display.printf("Zone: %d\n", zone);
    display.display();

    mqttClient.sendData(locationTopic+ picoID,"{\"id\": \"" + picoID + "\", \"value\": \"" + zoneStr + "\"}");

    // bool isAuthorised = authorisedZone(zone, type);     // Checks if user is authorised in zone
    // Serial.println("User allowed: " + Str(isAuthorised));
    // // If user is unauthorised in zone, flash red and buzz
    // blinkRed(strip, isAuthorised);

    // // If user is outside the airport, it will buzz
    // for (int i = 0; i < NUM_SOURCE_HISTORY; i++) {
    //     display.clearDisplay();
    //     updateSignals(wifiSignals);
    //     if (isEmpty(wifiSignals, NUM_WIFI_SOURCES)) {
    //         startAlarm(buzzerTone, display, buzzer);
    //         blinkRed(strip, false);
    //     }
    //     delay(1);   // short delay
    // }
    // stopAlarm(display, buzzer);


    delay(2000); // Send data every 5 seconds (adjust as needed)
}

void setup() {
    Serial.begin(115200);
    WiFi.mode(WIFI_STA);
    // Connect to Wi-Fi
    WiFi.begin(ssid, password);
    while (WiFi.status() != WL_CONNECTED) {
        delay(1000);
        Serial.print(".");
    }
    Serial.println("Connected to WiFi");

    // Connect to MQTT broker
    try {
        mqttClient.connectToMQTT(callback);
        Serial.println("MQTT connected");
    } catch (const std::exception& e) {
        Serial.println("MQTT not connected");
    }
    
    // Display setup
    display.setup();
    Serial.println("Display Setup");

    // Initialise climate sensor
    climate.setup();

    // Initialise LED strip
    strip.begin();
}