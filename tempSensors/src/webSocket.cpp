#include <Arduino.h>
#include <ArduinoWebsockets.h>

 // Creating WebSocket client object
using namespace websockets;
WebsocketsClient webClient;
 
void connectWebSocket(String serverURL) {
    if (webClient.connect(serverURL)) {
        Serial.println("Connected to WebSocket server!");
        webClient.send("Hello from the sensor!");
    } else {
        Serial.println("Failed to connect to WebSocket server.");
    }
}