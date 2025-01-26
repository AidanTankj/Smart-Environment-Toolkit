#include <Arduino.h>
#include <WiFi.h>

void connect_manager(const char *ssid, const char *password) {
    Serial.begin(115200);
    WiFi.mode(WIFI_STA);
    Serial.printf("Connecting to '%s'\n", ssid);
    WiFi.begin(ssid, password);
    int status = WiFi.waitForConnectResult(10000);
    if (status == WL_CONNECTED) {
        Serial.println("Wi-Fi Connected!");
        Serial.println(WiFi.localIP()); // Print the Pico's IP address
    } else {
        Serial.println(".");
    }
}

void send_data(WiFiClient *client, uint32_t type, uint32_t device, uint32_t data) {
    Serial.println("Attempting to send data...");

    uint8_t buffer[12]; // Buffer for 3 * 4 bytes (uint32_t)
    *(uint32_t *)buffer = type;            // Data type 
    *(uint32_t *)(buffer + 4) = device;    // Device ID
    *(uint32_t *)(buffer + 8) = data;      // Sensor data

    client->write(buffer, sizeof(buffer)); // Send data to the server
    Serial.println("Data sent!");
}