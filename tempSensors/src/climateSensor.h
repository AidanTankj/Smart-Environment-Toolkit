#ifndef CLIMATE_SENSOR_H
#define CLIMATE_SENSOR_H

#include <Adafruit_GFX.h>
#include <Adafruit_SSD1306.h>
#include "bme68xLibrary.h"

// Function declarations
void initClimateSensor(Adafruit_SSD1306 &display, Bme68x &bme);
double tempValue(Adafruit_SSD1306 &display, Bme68x &bme);

#endif 