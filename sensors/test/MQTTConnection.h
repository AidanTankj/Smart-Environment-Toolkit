#include <PubSubClient.h>

// Declare the global variable to store the last received message
extern String lastMessage;

void connectToMQTT(const char* mqttServer, int mqttPort, PubSubClient mqttClient, String serverTopic);
void maintainConnection(const char* mqttServer, int mqttPort, PubSubClient mqttClient);
void sendData(String topic, String value, PubSubClient mqttClient, String picoID);
void callback(char* topic, byte* payload, unsigned int length);