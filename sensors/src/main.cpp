#include <Arduino.h>
#include <Adafruit_GFX.h>
#include <Adafruit_SSD1306.h>
#include "bme68xLibrary.h"
#include "climateSensor.h"
#include "location.h"
#include <WiFi.h> 
#include "light.h"
#include <Adafruit_NeoPixel.h>
#include <PubSubClient.h>
#include "MQTTConnection.h"

// Define OLED screen dimensions
#define SCREEN_WIDTH 128
#define SCREEN_HEIGHT 64
#define OLED_RESET -1

#define NEW_GAS_MEAS (BME68X_GASM_VALID_MSK | BME68X_HEAT_STAB_MSK | BME68X_NEW_DATA_MSK)
#define SCREEN_ADDRESS 0x3C ///< See datasheet for Address; 0x3D for 128x64, 0x3C for 128x32

// Define for LED strip
#define PIN_WS2812B  6  // The ESP8266 pin that connects to WS2812B
#define NUM_PIXELS   3  // The number of LEDs (pixels) on WS2812B
#define DELAY_INTERVAL 500

// Create display and sensor objects
Adafruit_SSD1306 display(SCREEN_WIDTH, SCREEN_HEIGHT, &Wire, OLED_RESET);
Bme68x bme;

//WiFI           
const char* ssid = "iPhone Danylo XR";
const char* password = "11301729";
WiFiClient client;

// MQTT broker 
const char* mqttServer = "172.20.10.12";     // My laptops local IP
const int mqttPort = 1883;
PubSubClient mqttClient(client);            // Broker instance
const char* typeTopic = "sensor/type";      // Topic for getting the type the pico is
const char* locationTopic = "location/";
const char* temperatureTopic = "temperature/";

// Instance of the LED strip
Adafruit_NeoPixel strip(NUM_PIXELS, PIN_WS2812B, NEO_GRB + NEO_KHZ800);

// Pico type (staff, passenger, luggage, visitor)
const String picoID = "pico_2";
String type;


void setup() {
    Serial.begin(115200);

    // Connect to Wi-Fi
    WiFi.mode(WIFI_STA);
    WiFi.begin(ssid, password);
    while (WiFi.status() != WL_CONNECTED) {
        delay(1000);
        Serial.println("Connecting to WiFi...");
    }
    Serial.println("Connected to WiFi");

    // Connect to MQTT broker
    connectToMQTT(mqttServer, mqttPort, mqttClient);
    // mqttClient.setCallback(callback);                       // Set the callback function
    // mqttClient.subscribe("sensor/type");                    // Subscribe to topic 
    // type = lastMessage;                                     // The type of the pico received from server

    display.display();
    delay(2000);
    display.clearDisplay(); //Clear the OLED display buffer

    display.clearDisplay();
    display.setTextSize(1);
    display.setTextColor(SSD1306_WHITE);
    display.setCursor(0, 0);
    
    // Initialize the climate sensor
    initClimateSensor(display, bme);

    // Initialise LED strip
    strip.begin();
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
    // Maintain connection to broker
    maintainConnection(mqttServer, mqttPort, mqttClient);
    connectToMQTT(mqttServer, mqttPort, mqttClient);

    // if (!mqttClient.connected()) {
    //     Serial.println("Reconnecting to MQTT broker...");
    //     if (mqttClient.connect("pico-client")) {
    //         Serial.println("Reconnected to MQTT broker");
    //     } else {
    //         Serial.println("Failed to reconnect to MQTT broker");
    //         Serial.println("State: " + String(mqttClient.state()));
    //     }
    // }
    // mqttClient.loop(); // Maintain MQTT connection

    // Read and display climate values
    display.setCursor(0, 32);
    double tempData = tempValue(display, bme);
    String tempDataStr = String(tempData);
    // String tempString = "id:1,value:" + tempDataStr;
    // Serial.println(tempString);

    sendData(temperatureTopic + picoID, tempDataStr);
    delay(2000);

    // sendData(temperatureTopic, tempDataStr);

    // // Calculate position
    // for (int i = 0; i < NUM_SOURCE_HISTORY; i++) {
    //     updateSignals();
    //     delay(1);   // short delay
    // }

    // int zone = calculatePosition(); // Assuming 1 - check in area, 2 - security, 3 - boarding
    // String zoneStr = String(zone);  // Convert zone to string

    // Sending location data
    // mqttClient.publish(locationTopic, zoneStr.c_str());
    // Sending temperature data
    // mqttClient.publish(temperatureTopic, tempString.c_str());

    // bool isAuthourised = authorisedZone(zone, type); // Checks if user is allowed in the zone 

    // If user is unauthorised in zone, flash red
    // if (!isAuthourised) {
    //     strip.clear();
    //     blinkRed(strip);
    // }
}

