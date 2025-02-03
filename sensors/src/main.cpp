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

#include "location.h"
#include "light&Sound.h"


// Wi-Fi credentials
const char* ssid = "Phone"; // xD it worked only with iPhone XR for me
const char* password = "abcdefgh";
WiFiClient wifiClient;

// MQTT broker details
const char* mqttServer = "192.168.103.59"; // My laptops local IP
const int mqttPort = 1883;

PubSubClient mqttClient(wifiClient);
String tempTopic = "temperature/";
String locationTopic = "location/";

// Pico ID
const String picoID = "3";

String type = "Passenger";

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
int wifiSignals[NUM_WIFI_SOURCES][NUM_SOURCE_HISTORY] = {0};    // Stores each measurement 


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
    if (mqttClient.connect("pico-client-3")) {
        Serial.println("Connected to MQTT broker");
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


void loop() {
    //Maintaining connection
    //  if (!mqttClient.connected()) {
    //     Serial.println("Reconnecting to MQTT broker...");
    //     if (mqttClient.connect("pico-client-3")) {
    //         Serial.println("Reconnected to MQTT broker");
    //     } else {
    //         Serial.println("Failed to reconnect to MQTT broker");
    //         Serial.println("State: " + String(mqttClient.state()));
    //     }
    // }
    // mqttClient.loop(); // Maintain MQTT connection
    // connectToMQTT();

    /*
       Climate Values 
    */
     
    // double tempData = climate.getTemperature();      // Reading climate values
    // String tempDataStr = String(tempData);          // int to string

    // sendData("temperature/" + picoID, String(tempData));  // Sending temperature data

    /*
        Location data
    */

    for (int i = 0; i < NUM_SOURCE_HISTORY; i++) {     // Calculate position
        updateSignals(wifiSignals);
        delay(1);   // short delay
    }

    Serial.println("Calculating zone...");
    int zone = calculatePosition(wifiSignals); // Assuming 1 - check in area, 2 - security, 3 - boarding
    String zoneStr = String(zone);  // Convert zone to string
    Serial.println("Zone: " + zoneStr);
    display.prepare();
    display.printf("Zone: %d\n", zone);
    display.display();

    // sendData(locationTopic+ picoID, String(zoneStr));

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
    // Serial.begin(115200);
    // WiFi.mode(WIFI_STA);
    // // Connect to Wi-Fi
    // WiFi.begin(ssid, password);
    // while (WiFi.status() != WL_CONNECTED) {
    //     delay(1000);
    //     Serial.println("Connecting to WiFi...");
    // }
    // Serial.println("Connected to WiFi");

    // Connect to MQTT broker
    // connectToMQTT();
    // Connect to MQTT broker
    // mqttClient.setServer(mqttServer, mqttPort);
    // mqttClient.setKeepAlive(60); // Set keep-alive to 60 seconds
    // if (mqttClient.connect("pico-client-3")) {
    //     Serial.println("Connected to MQTT broker");
    // } else {
    //     Serial.println("Failed to connect to MQTT broker");
    //     Serial.println("State: " + String(mqttClient.state()));
    // }

    // Display setup
    display.setup();

    // Initialise climate sensor
    climate.setup();

    // Initialise LED strip
    strip.begin();
}