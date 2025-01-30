// #include <Arduino.h>
// #include "WiFi.h"

// #include "MQTTConnection.h"
// #include <PubSubClient.h>


// #include "Display.h"

// // Wi-Fi credentials
// const char* ssid = "iPhone Danylo XR"; // xD it worked only with iPhone XR for me
// const char* password = "11301729";

// // MQTT broker details
// const char* mqttServer = "172.20.10.5"; // My laptops local IP
// const int mqttPort = 1883;

// PubSubClient mqttClient(wifiClient);

// // Pico ID
// const String picoID = "pico_1";

// WiFiClient wifiClient;

// void connectToWiFi() {
//     WiFi.mode(WIFI_STA);
//     Serial.print("Connecting to Wi-Fi...");
//     WiFi.begin(ssid, password);
//     while (WiFi.status() != WL_CONNECTED) {
//         delay(1000);
//         Serial.print(".");
//     }
//     Serial.println("\nConnected to Wi-Fi");
// }

// void connectToMQTT() {
//     // Connect to MQTT broker
//     mqttClient.setServer(mqttServer, mqttPort);
//     mqttClient.setKeepAlive(60); // Set keep-alive to 60 seconds
//     if (mqttClient.connect("pico-client")) {
//         Serial.println("Connected to MQTT broker");
//     } else {
//         Serial.println("Failed to connect to MQTT broker");
//         Serial.println("State: " + String(mqttClient.state()));
//     }
// }

// // void sendData(String topic, String value) {
// //     if (mqttClient.connected()) {
// //         String jsonPayload = "{\"id\": \"" + picoID + "\", \"value\": \"" + value + "\"}";
// //         mqttClient.publish(topic.c_str(), jsonPayload.c_str());
// //         Serial.println("Data sent: " + jsonPayload);
// //     } else {
// //         Serial.println("MQTT not connected");
// //     }
// // }

// // which user am I
// // TODO: get this from the backend after connecting to internet
// const int USER_ID = 0;

// Display display = Display();

// void loop() {
//     if (!mqttClient.connected()) {
//         Serial.println("Reconnecting to MQTT broker...");
//         if (mqttClient.connect("pico-client")) {
//             Serial.println("Reconnected to MQTT broker");
//         } else {
//             Serial.println("Failed to reconnect to MQTT broker");
//             Serial.println("State: " + String(mqttClient.state()));
//         }
//     }
//     mqttClient.loop(); // Maintain MQTT connection
//     connectToMQTT();
//     sendData("temperature/", "xmsak", mqttClient, picoID);
//     delay(2000); // Send data every 5 seconds (adjust as needed)

//     // for (int i = 0; i < NUM_SOURCE_HISTORY; i++) {
//     //     display.clearDisplay();
//     //     updateSignals();
//     //     delay(1);   // short delay
//     // }
//     // sendPosition();
// }

// void setup() {
//     Serial.begin(115200);
//     WiFi.mode(WIFI_STA);
//     // Connect to Wi-Fi
//     WiFi.begin(ssid, password);
//     while (WiFi.status() != WL_CONNECTED) {
//         delay(1000);
//         Serial.println("Connecting to WiFi...");
//     }
//     Serial.println("Connected to WiFi");

//     // Connect to MQTT broker
//     connectToMQTT();

//     // Need to add logic of reading location
// }