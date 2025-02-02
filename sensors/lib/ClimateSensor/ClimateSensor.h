/**
 * @file ClimateSensor.h
 * @date 2024/10/27
 ************************/

#ifndef CLIMATESENSOR_H
#define CLIMATESENSOR_H

#include "bme68xLibrary.h"

/**
 * @brief Allows the collection of data related to the climate
 * @details Currently collection of data is limited to temperature but can be extended to humidity and pressure
 * @author Rimvydas Kersys
 */
class ClimateSensor {
private:
    
    // not too sure how to use this
    // #define NEW_GAS_MEAS (BME68X_GASM_VALID_MSK | BME68X_HEAT_STAB_MSK | BME68X_NEW_DATA_MSK)

    Bme68x bme;
    bme68xData data;
    
    unsigned long lastFetchTime;
    unsigned long fetchInterval;
    float Temperature;
    float Humidity;
    float Pressure;

    void fetchData() {
        uint8_t nFieldsLeft = 0;
        float temp = 0;
        float hum = 0;
        float pres = 0;

        if (bme.fetchData()) {
            int i = 0;
            do {
                nFieldsLeft = bme.getData(data);
                temp += (float)data.temperature - 4.49;
                hum += (float)data.humidity;
                pres += (float)data.pressure/1000;

                if (data.gas_index == 2) /* Sequential mode sleeps after this measurement */
                    delay(250);

                i++;
            } while (nFieldsLeft); // gets data up to 3 times
            Temperature = temp / i;
            Humidity = hum / i;
            Pressure = pres / i;
        } else {
            Serial.println("No data available!");
        }
    }

public:  

    /**
     * @brief ClimateSensor Constructor
     */
    ClimateSensor() : lastFetchTime(0), fetchInterval(1000) {} // 1 second fetch interval

    /**
     * @brief initialises the climate sensor to collect data
     */
    void setup() {

        bme.begin(0x76, Wire);

        if (bme.checkStatus()) {
            if (bme.checkStatus() == BME68X_ERROR)
            {
                Serial.println("Climate Sensor Error: " + bme.statusString());
                return;
            }
            else if (bme.checkStatus() == BME68X_WARNING)
            {
                Serial.println("Climate Sensor Warning: " + bme.statusString());
            }
        }

        bme.setTPH();
        uint16_t tempProf[10] = {100, 200, 320};
        uint16_t durProf[10] = {150, 150, 150};

        bme.setSeqSleep(BME68X_ODR_250_MS);
        bme.setHeaterProf(tempProf, durProf, 3);
        bme.setOpMode(BME68X_SEQUENTIAL_MODE);
    }

    /**
     * @brief gets the current temperature
     * @return the temperature
     */
    float getTemperature() {
        if (millis() - lastFetchTime > fetchInterval) {
            fetchData();
            lastFetchTime = millis();
        }
        return Temperature;
    }

    /**
     * @brief gets the current humidity
     * @return the humidity
     */
    float getHumidity() {
        if (millis() - lastFetchTime > fetchInterval) {
            fetchData();
            lastFetchTime = millis();
        }
        return Humidity;
    }

    /**
     * @brief gets the current pressure
     * @return the pressure
     */
    float getPressure() {
        if (millis() - lastFetchTime > fetchInterval) {
            fetchData();
            lastFetchTime = millis();
        }
        return Pressure;
    }
};

#endif