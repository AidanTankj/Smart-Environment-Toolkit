#include "MQTTConnection.h"

// Global variable to store the last received message
String lastMessage;

// Connect to MQTT broker
void connectToMQTT(const char* mqttServer, int mqttPort, PubSubClient mqttClient) {
    Serial.println("Connecting to broker...");
    mqttClient.setServer(mqttServer, mqttPort);
    mqttClient.setKeepAlive(60); // Set keep-alive to 60 seconds
    if (mqttClient.connect("pico-client", "status/esp32", 1, true, "Offline")) {
        Serial.println("Connected to MQTT broker");
    } else {
        Serial.println("Failed to connect to MQTT broker");
        Serial.println("State: " + String(mqttClient.state()));
        delay(2000);
    }
}

// Maintain connection to broker
void maintainConnection(const char* mqttServer, int mqttPort, PubSubClient mqttClient) {
    if (!mqttClient.connected()) {
        Serial.println("Reconnecting to MQTT broker...");
        if (mqttClient.connect("pico-client")) {
            Serial.println("Reconnected to MQTT broker");
        } else {
            Serial.println("Failed to reconnect to MQTT broker");
            Serial.println("State: " + String(mqttClient.state()));
        }
    }
    mqttClient.loop();
}

// Sending data
void sendData(String topic, String value, PubSubClient mqttClient, String picoID) {
    if (mqttClient.connected()) {
        String jsonPayload = "{\"id\": \"" + picoID + "\", \"value\": \"" + value + "\"}";
        mqttClient.publish(topic.c_str(), jsonPayload.c_str());
        Serial.println("Data sent: " + jsonPayload);
    } else {
        Serial.println("MQTT not connected");
    }
}

// Function to process the received message
String messageReceived(char* topic, byte* payload, unsigned int length) {
    Serial.print("Message received on topic: ");
    Serial.println(topic);

    // Convert payload to string
    String message;
    for (int i = 0; i < length; i++) {
        message += (char)payload[i];
    }

    Serial.print("Message: ");
    Serial.println(message);

    return message; // You can use this value elsewhere if needed
}

// MQTT callback function
void callback(char* topic, byte* payload, unsigned int length) {
    // Call the messageReceived function to process the message
    lastMessage = messageReceived(topic, payload, length);

    Serial.print("Message: ");
    Serial.println(lastMessage);
}