#include <Arduino.h>
#include <Adafruit_GFX.h>
#include <Adafruit_SSD1306.h>
#include "bme68xLibrary.h"
#include "climateSensor.h"
#include "wifi.h"

// Define OLED screen dimensions
#define SCREEN_WIDTH 128
#define SCREEN_HEIGHT 64
#define OLED_RESET -1

// Create display and sensor objects
Adafruit_SSD1306 display(SCREEN_WIDTH, SCREEN_HEIGHT, &Wire, OLED_RESET);
Bme68x bme;

//WiFI 
#define SERVER_IP "192.168.10.1"        // Server IP 
#define SERVER_PORT 5200                // Port server is listening
const char* ssid = "Kitchen";
const char* password = "Havana12";
int port = 4242;
WiFiServer server(port);
WiFiClient client;


void setup() {
    Wire.begin();
    Serial.begin(115200);

    //Connect to Wifi
    connect_manager(ssid, password);

    // Initialize the climate sensor and OLED display
    initClimateSensor(display, bme);
}

void loop() {
    // Read and display climate values
    double tempData = tempValue(display, bme);
    delay(1000);

    // Sending temperature data
    if (client.connected()) {
        send_data(&client, 1, 1, tempData);
    } else {
        Serial.println("Client not connected. Reconnecting...");
        client.connect(SERVER_IP, SERVER_PORT);
    }

    delay(1000); 
}