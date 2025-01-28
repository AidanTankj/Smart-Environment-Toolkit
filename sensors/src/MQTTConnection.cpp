#include "MQTTConnection.h"

// Connect to MQTT broker
void connectToMQTT(const char* mqttServer, int mqttPort, PubSubClient mqttClient) {
    mqttClient.setServer(mqttServer, mqttPort);
    mqttClient.setKeepAlive(60); // Set keep-alive to 60 seconds
    if (mqttClient.connect("pico-client")) {
        Serial.println("Connected to MQTT broker");
    } else {
        Serial.println("Failed to connect to MQTT broker");
        Serial.println("State: " + String(mqttClient.state()));
    }
}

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