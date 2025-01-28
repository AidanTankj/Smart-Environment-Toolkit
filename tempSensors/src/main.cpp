#include <Arduino.h>
#include <Adafruit_GFX.h>
#include <Adafruit_SSD1306.h>
#include "bme68xLibrary.h"
#include "climateSensor.h"
#include <WebSocketsClient.h>
#include <WiFi.h> 

// Define OLED screen dimensions
#define SCREEN_WIDTH 128
#define SCREEN_HEIGHT 64
#define OLED_RESET -1

#define NEW_GAS_MEAS (BME68X_GASM_VALID_MSK | BME68X_HEAT_STAB_MSK | BME68X_NEW_DATA_MSK)
#define SCREEN_ADDRESS 0x3C ///< See datasheet for Address; 0x3D for 128x64, 0x3C for 128x32

// Create display and sensor objects
Adafruit_SSD1306 display(SCREEN_WIDTH, SCREEN_HEIGHT, &Wire, OLED_RESET);
Bme68x bme;

//WiFI             // Port server is listening
const char* ssid = "Kitchen";
const char* password = "Havana12";
int port = 4242;
WiFiServer server(port);
WiFiClient client;

// WebSocket server address
const char* serverIP = "192.168.0.164"; 
const int serverPort = 8081;               
String serverURL = String("ws://") + serverIP + ":" + String(serverPort);
WebSocketsClient webSocket;    // Websocket client instance

// Callback function for websocket events
void webSocketEvent(WStype_t type, uint8_t* payload, size_t length) {
    Serial.print("WStype = ");   
    Serial.println(type); 

    switch (type) {
    case WStype_DISCONNECTED:

      Serial.println("[WebSocket] Disconnected");
      break;

    case WStype_CONNECTED:
      Serial.println("[WebSocket] Connected to server");
      webSocket.sendTXT("Hello from Sensor!"); // Send initial message
      break;

    case WStype_TEXT:
      Serial.print("[WebSocket] Received: ");
      Serial.println((char*)payload);
      break;

    case WStype_BIN:
      Serial.println("[WebSocket] Received binary data");
      break;

    default:
      break;
  }
}


void setup() {
    Serial.begin(115200);

    //Initialising OLED display
    if (!display.begin(SSD1306_SWITCHCAPVCC, SCREEN_ADDRESS)) {
        Serial.println(F("SSD1306 allocation failed"));
        for (;;); // Stop execution
    }

    display.display();
    delay(2000);
    display.clearDisplay(); //Clear the OLED display buffer

    display.clearDisplay();
    display.setTextSize(1);
    display.setTextColor(SSD1306_WHITE);
    display.setCursor(0, 0);
    
    // Initialize the climate sensor
    initClimateSensor(display, bme);

    // Connect to WiFi
    WiFi.begin(ssid, password);

    while (WiFi.status() != WL_CONNECTED) {
        delay(1000);
        Serial.println("Connecting to WiFi...");
        display.println("Connecting to WiFi...");
    }
    Serial.println("Connected to WiFi.");
    display.println("Connected to WiFi.");

    // Initialise websocket connection
    webSocket.begin(serverIP, serverPort, "/");
    webSocket.onEvent(webSocketEvent);
    display.println("Connected to server.");
}

void loop() {
    webSocket.loop();

    // Read and display climate values
    display.setCursor(0, 32);
    double tempData = tempValue(display, bme);
    delay(10000);

}

