#include <PubSubClient.h>

void connectToMQTT(const char* mqttServer, int mqttPort, PubSubClient mqttClient);
void maintainConnection(const char* mqttServer, int mqttPort, PubSubClient mqttClient);
void callback(char* topic, byte* payload, unsigned int length);