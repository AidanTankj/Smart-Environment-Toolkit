#ifndef WIFI_H
#define WIFI_H

#include <WiFi.h> 

void connect_manager(const char *ssid, const char *password);
void send_data(WiFiClient *client, uint32_t type, uint32_t device, uint32_t data);

#endif