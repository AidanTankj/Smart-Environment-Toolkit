#include <Arduino.h>
#include <Adafruit_GFX.h>
#include <Adafruit_SSD1306.h>
#include "bme68xLibrary.h"
#include "climateSensor.h"
#include <WiFi.h>
#include <PubSubClient.h>

// Define OLED screen dimensions
#define SCREEN_WIDTH 128
#define SCREEN_HEIGHT 64
#define OLED_RESET -1

#define NEW_GAS_MEAS (BME68X_GASM_VALID_MSK | BME68X_HEAT_STAB_MSK | BME68X_NEW_DATA_MSK)
#define SCREEN_ADDRESS 0x3C ///< See datasheet for Address; 0x3D for 128x64, 0x3C for 128x32

// Create display and sensor objects
Adafruit_SSD1306 display(SCREEN_WIDTH, SCREEN_HEIGHT, &Wire, OLED_RESET);
Bme68x bme;

//WiFI             
const char* ssid = "Sye's iPhone";
const char* password = "123456789";
int port = 4242;
WiFiServer server(port);
WiFiClient client;

// MQTT broker details
const char* mqttServer = "172.20.10.8";     // My laptops local IP
const int mqttPort = 1883;                  // Port it'a listening on
PubSubClient mqttClient(client);
const char* topic = "temperature/";

// Pico details
String picoID = "pico_1";


// Function to connect to Wi-Fi
void connectWiFi() {
    Serial.print("Connecting to Wi-Fi...");
    WiFi.begin(ssid, password);
    while (WiFi.status() != WL_CONNECTED) {
        delay(2000);
        Serial.print(".");
    }
    Serial.println("\nConnected to " + WiFi.localIP().toString());
}

// Function to connect to MQTT broker
void connectMQTT() {
    mqttClient.setServer(mqttServer, mqttPort);
    while (!mqttClient.connected()) {
        Serial.print("Connecting to MQTT broker... ");
        if (mqttClient.connect("pico_client")) {
            Serial.println("Connected to MQTT broker");
        } else {
            Serial.print("Failed, rc=");
            Serial.print(mqttClient.state());
            Serial.println(" Retrying in 5 seconds...");
            delay(5000);
        }
    }
}

void setup() {
    Serial.begin(115200);
    initClimateSensor(display, bme);
    // connectWiFi();
    // connectMQTT();
}

void loop() {
    double tempData = tempValue(display, bme);      // Reading climate values
    String tempDataStr = String(tempData);          // int to string
    Serial.println("Temp: " + tempDataStr);
    delay(5000);
}
