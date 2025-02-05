#ifndef SIGNAL_PROCESSOR_H
#define SIGNAL_PROCESSOR_H

#include <Arduino.h>
#include "WiFi.h"
#include "location.h"

// Constants
#define NUM_WIFI_SOURCES 3
#define NUM_SOURCE_HISTORY 10
#define NO_DATA 500

// Static variables
static int wifiSignals[NUM_WIFI_SOURCES][NUM_SOURCE_HISTORY] = {NO_DATA};
static int currentZone = 0;

class Location {
private:

public:

    /**
     * @brief Scans for available WiFi networks and updates historical record of signal strengths for each detected network
     */
    void static updateSignals() {
        int networks = WiFi.scanNetworks();
        
        // shift all info
        for (int id = 0; id < NUM_WIFI_SOURCES; id++) {
            for (int j = 1; j < NUM_SOURCE_HISTORY; j++)
                wifiSignals[id][j - 1] = wifiSignals[id][j];
            wifiSignals[id][NUM_SOURCE_HISTORY - 1] = NO_DATA;
        }

        for (int i = 0; i < networks; i++) {
            String name = String(WiFi.SSID(i));
            if (!name.startsWith("PicoW-R")) continue;

            unsigned int id = name.substring(7).toInt() - 1;

            int volume = WiFi.RSSI(i);

            // shift source history by 1 and add volume to the end
            wifiSignals[id][NUM_SOURCE_HISTORY - 1] = volume;
            
            // DEBUGGING
            // for (int id = 0; id < NUM_WIFI_SOURCES; id++)
            //     Serial.printf("%d, %d | ", id, wifiSignals[id][0]);
            // Serial.printf("\n");
        }

    }

    /**
     * @brief Calculates the location of the pico based on the signal strengths of the detected networks
     */
    int static calculatePosition(){
        for (int i = 0; i < NUM_SOURCE_HISTORY; i++) {     // Calculate position
            updateSignals();
            delay(1);   // short delay
        }
        
        // closest Station [0] and its average [1]
        int closestStations[3][2] = {0};

        // iterate through each wifi source
        for (int id = 0; id < NUM_WIFI_SOURCES; id++) {
            float average = 0.0;

            // iterate through each sample collected and get average
            for (int sample = 0; sample < NUM_SOURCE_HISTORY; sample++) average += wifiSignals[id][sample];
            average = average / NUM_SOURCE_HISTORY;
            if (average < 0) average *= -1;

            // iterate through top three closest stations
            for (int leader = 0; leader < 3; leader++) {
                // Serial.println("HELOO!!???");
                // Serial.printf("%d, %d\n", average, closestStations[leader][1]);
                if (average > closestStations[leader][1] && closestStations[leader][1] != 0) continue;
                // Serial.println("WORKING");
                // rearrange leaderboard to have correct information
                for (int place = 2; place > leader; place--) {
                    closestStations[place][0] = closestStations[place-1][0];
                    closestStations[place][1] = closestStations[place-1][1];
                }
                closestStations[leader][0] = id+1;
                closestStations[leader][1] = average;
                break;
            }
            // Serial.printf("%d: %f\n", id, average);
        }
        // Serial.println("Leaderboard:");
        // for (int id = 0; id < 3; id++) {
        //     Serial.printf("%d, %d\n", closestStations[id][0], closestStations[id][1]);
        // }

        // display.prepare();
        // Serial.println("Top 3:");
        // display.printf("Top 3\n\n");
        // for (int id = 0; id < 3; id++) {
        //     Serial.printf("%d, %d\n", closestStations[id][0], closestStations[id][1]);
        //     display.printf("%d, %d\n", closestStations[id][0], closestStations[id][1]);
        // }
        // display.display();

        currentZone = closestStations[0][0];
        return closestStations[0][0];
    }

    /**
     * @brief Checks if the user is in the correct zone based on their type and the zone they are in
     * @param type string value representing the type of user
     * @return boolean value representing whether the user is authorised to be in the zone
     */
    bool static authorisedZone(String type) {
        switch (currentZone) {
            // Check in zone
            case 1:
                if (type == "Visitor" || type == "Staff") {
                    return true;
                } else {
                    return false;
                }

            // Security zone
            case 2:
                if (type == "Luggage" || type == "Passenger" || type == "Staff") {
                    return true;
                } else {
                    return false;
                }

            // Boarding zone
            case 3:
                if (type == "Luggage" || type == "Passenger" || type == "Staff") {
                    return true;
                } else {
                    return false;
                }

            // Default case to handle unexpected zone values
            default:
                return false;
        }
    }
};

#endif