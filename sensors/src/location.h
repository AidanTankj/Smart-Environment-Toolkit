#ifndef SIGNAL_PROCESSOR_H
#define SIGNAL_PROCESSOR_H

#include <Arduino.h>

#define NUM_WIFI_SOURCES 3
#define NUM_SOURCE_HISTORY 10

// Function declarations
void updateSignals();
int calculatePosition();
bool authorisedZone(int zone, String type);

#endif