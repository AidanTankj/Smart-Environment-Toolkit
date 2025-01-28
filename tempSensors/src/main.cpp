#include <Arduino.h>
#include <Adafruit_GFX.h>
#include <Adafruit_SSD1306.h>
#include "bme68xLibrary.h"
#include "climateSensor.h"
#include <WebSockets.h>
#include <WiFi.h> 

// Define OLED screen dimensions
#define SCREEN_WIDTH 128
#define SCREEN_HEIGHT 64
#define OLED_RESET -1

// Create display and sensor objects
Adafruit_SSD1306 display(SCREEN_WIDTH, SCREEN_HEIGHT, &Wire, OLED_RESET);
Bme68x bme;

//WiFI             // Port server is listening
const char* ssid = "Kicthen";
const char* password = "Havana12";
int port = 4242;
WiFiServer server(port);
WiFiClient client;

// WebSocket server address
const char* serverIP = "192.168.1.100"; // Replace with your server's IP
const int serverPort = 8081;                // Replace with your server's port
String serverURL = String("ws://") + serverIP + ":" + String(serverPort);


void setup() {
    Serial.begin(115200);

    // Initialize display with I2C address
    if (!display.begin(SSD1306_SWITCHCAPVCC, OLED_I2C_ADDRESS))
    {
        Serial.println(F("SSD1306 allocation failed"));
        for (;;)
            ; // Halt the program if the display fails to initialize
    }

    // Clears display at the start
    display.clearDisplay();
    display.display();

    // Connect to WiFi
    WiFi.begin(ssid, password);
    while (WiFi.status() != WL_CONNECTED) {
        delay(1000);
        Serial.println("Connecting to WiFi...");
    }
    Serial.println("Connected to WiFi");

    // Initialize the climate sensor and OLED display
    initClimateSensor(display, bme);
}

void loop() {
    // Read and display climate values
    double tempData = tempValue(display, bme);
    delay(1000);
}

