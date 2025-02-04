#ifndef SIGNAL_PROCESSOR_H
#define SIGNAL_PROCESSOR_H

#include <Arduino.h>

#define NUM_WIFI_SOURCES 3
#define NUM_SOURCE_HISTORY 10
#define NO_DATA 500

// Function declarations
void updateSignals(int wifiSignals[NUM_WIFI_SOURCES][NUM_SOURCE_HISTORY] );
int calculatePosition(int wifiSignals[NUM_WIFI_SOURCES][NUM_SOURCE_HISTORY] );
bool authorisedZone(int zone, String type);

#endif