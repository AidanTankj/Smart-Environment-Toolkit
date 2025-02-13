#ifndef MQTTCONNECTION_H
#define MQTTCONNECTION_H

#include <PubSubClient.h>
#include <WiFi.h>

class MQTT : public PubSubClient {
    private:
        const char* mqttServer;
        const char* picoClient;
        int mqttPort;
        String serverTopic;
        WiFiClient wifiClient;
    
        // Store the last received message
        String lastMessage;
    public:
        MQTT(char* mqttServer, int mqttPort, String serverTopic, WiFiClient wifiClient, char* picoClient) : PubSubClient(wifiClient) {
            this->mqttServer = mqttServer;
            this->mqttPort = mqttPort;
            this->serverTopic = serverTopic;
            this->wifiClient = wifiClient;
            this->picoClient = picoClient;
        }
        ~MQTT() {}

        void connectToMQTT(void (*callback)(char *, uint8_t *, unsigned int)) {
            // Connect to MQTT broker
            this->setServer(mqttServer, mqttPort);
            this->setKeepAlive(60); // Set keep-alive to 60 seconds
            this->setCallback(callback);
            if (this->connect("pico-client")) {
                Serial.println("Connected to MQTT broker");
                //Subscribe to server topics
                this->subscribe(serverTopic.c_str());
                Serial.println("Subscribed to: " + serverTopic);
            } else {
                Serial.println("Failed to connect to MQTT broker");
                Serial.println("State: " + String(this->state()));
            }
        }
        
        void maintainConnection() {
            if (!this->connected()) {
                Serial.println("Reconnecting to MQTT broker...");
                if (this->connect("pico-client")) {
                    Serial.println("Reconnected to MQTT broker");
                } else {
                    Serial.println("Failed to reconnect to MQTT broker");
                    Serial.println("State: " + String(this->state()));
                }
            }
            this->loop();
        }
        
        void sendData(String topic, String jsonPayload) {
            if (this->connected()) {
                this->publish(topic.c_str(), jsonPayload.c_str());
                Serial.println("Data sent: " + jsonPayload);
            } else {
                Serial.println("send data FAILURE: MQTT not connected");
            }
        }
};

#endif