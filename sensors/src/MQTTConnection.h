#include <PubSubClient.h>

// Declare the global variable to store the last received message
extern String lastMessage;

void connectToMQTT(const char* mqttServer, int mqttPort, PubSubClient mqttClient);
void maintainConnection(const char* mqttServer, int mqttPort, PubSubClient mqttClient);
void callback(char* topic, byte* payload, unsigned int length);