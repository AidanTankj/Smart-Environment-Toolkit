#include "climateSensor.h"
#include <Wire.h>
#include <Arduino.h>

#define NEW_GAS_MEAS (BME68X_GASM_VALID_MSK | BME68X_HEAT_STAB_MSK | BME68X_NEW_DATA_MSK)
#define SCREEN_ADDRESS 0x3C ///< See datasheet for Address; 0x3D for 128x64, 0x3C for 128x32

// Initialize the climate sensor and OLED display
void initClimateSensor(Adafruit_SSD1306 &display, Bme68x &bme) {
    // if (!display.begin(SSD1306_SWITCHCAPVCC, SCREEN_ADDRESS)) {
    //     Serial.println(F("SSD1306 allocation failed"));
    //     for (;;); // Stop execution
    // }

    // display.display();
    // delay(2000);
    // display.clearDisplay(); //Clear the OLED display buffer

    // Initialize climate sensor
    Wire.begin();
    bme.begin(0x76, Wire);

    if (bme.checkStatus() == BME68X_ERROR) {
        Serial.println("Sensor error: " + bme.statusString());
        return;
    } else if (bme.checkStatus() == BME68X_WARNING) {
        Serial.println("Sensor warning: " + bme.statusString());
    }

    // Configure temperature, pressure, and humidity
    bme.setTPH();

    // Sets sensor heater configuration for temperature, pressure and humidity
    uint16_t tempProf[10] = {100, 200, 320};
    // Sets heating duration in milliseconds
    uint16_t durProf[10] = {150, 150, 150};

    bme.setSeqSleep(BME68X_ODR_250_MS);
    bme.setHeaterProf(tempProf, durProf, 3);
    bme.setOpMode(BME68X_SEQUENTIAL_MODE);
}

// Read and display climate values
double tempValue(Adafruit_SSD1306 &display, Bme68x &bme) {
    bme68xData data;
    uint8_t nFieldsLeft = 0;

    delay(150);

    if (bme.fetchData()) {
        do {
            nFieldsLeft = bme.getData(data);

            Serial.println("Temperature: " + String(data.temperature - 4.49));

            // display.clearDisplay();
            // display.setTextSize(1);
            // display.setTextColor(SSD1306_WHITE);
            // display.setCursor(0, 0);

            display.print(F("Temp:     "));
            display.print(String(data.temperature - 4.49));
            display.println(F("'C"));
            display.display();

            if (data.gas_index == 2) // Sequential mode sleeps after this measurement
                delay(500);
            display.fillRect(0, 32, 128, 28, SSD1306_BLACK);
        } while (nFieldsLeft);
    }

    double tempValue = data.temperature - 4.49;
    return tempValue;
}