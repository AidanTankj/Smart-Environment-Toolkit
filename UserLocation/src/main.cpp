#include <Arduino.h>
#include "WiFi.h"

#include "Display.h"
#include "Buzzer.h"

// which user am I
// TODO: get this from the backend after connecting to internet
const int USER_ID = 0;
const char* LOCATION = "Newcastle Airport";

Display display = Display();
Buzzer buzzer = Buzzer();

// The expected number of Wifi Sources the device should look for
const int NUM_WIFI_SOURCES = 3;
// Amount of measurements to take before sending it's position
const int NUM_SOURCE_HISTORY = 10;

// stores each measurement
int wifiSignals[NUM_WIFI_SOURCES][NUM_SOURCE_HISTORY] = {0};

// Checks if no valid pico's found
const int FINDING_TRIES = 5;  // how many times the pico will check for a nearby router
int notThere = 0;
int buzzerTone = 800;

/**
 * Starts an alarm on the PICO
 */
void startAlarm() {
    display.prepare();
    display.printf("Return to %s", LOCATION);
    display.display();

    buzzer.playTone(buzzerTone);
    if (buzzerTone == 800) buzzerTone = 900;
    else buzzerTone = 800;
}

/**
 * @brief Stop's the alarm on the PICO
 */
void stopAlarm() {
    display.prepare();
    display.display();
    buzzer.stop();
}

/**
 * @brief check's all nearby wifi networks and updates network history
 */
void updateSignals() {
    int networks = WiFi.scanNetworks();
    
    // shift all info
    for (int id = 0; id < NUM_WIFI_SOURCES; id++) {
        for (int j = 1; j < NUM_SOURCE_HISTORY; j++)
            wifiSignals[id][j - 1] = wifiSignals[id][j];
        wifiSignals[id][NUM_SOURCE_HISTORY - 1] = 0;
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
 * @brief get's the position of the PICO
 * @return the ID of the closest router
 */
int calculatePosition(){
    // static unsigned int position = 0;   // start with invalid position of id 0
    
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

    display.prepare();
    Serial.println("Top 3:");
    display.printf("Top 3\n\n");
    for (int id = 0; id < 3; id++) {
        Serial.printf("%d, %d\n", closestStations[id][0], closestStations[id][1]);
        display.printf("%d, %d\n", closestStations[id][0], closestStations[id][1]);
    }
    display.display();

    return closestStations[0][0];
}

/**
 * @brief Get's the location of the PICO and send's it to the backend
 */
void sendPosition() {
    calculatePosition();
    // TODO: ADD THE SENDING TO BACKEND CODE
}

/**
 * @brief Checks whether a 2D array is empty
 * @param arr the Array to check in the form Arr[row][col]
 * @param rows how many rows in the array
 * @param cols how many columns in the array
 * @returns true or false
 */
bool isEmpty(int arr[][NUM_SOURCE_HISTORY], int rows) {
    for (int i = 0; i < rows; i++) {
        for (int j = 0; j < NUM_SOURCE_HISTORY; j++) {
            if (arr[i][j] != 0) return false;
        }
    }
    return true;
}

void setup() {
    Serial.begin(115200);
    // while(!Serial); // DEBUGGING ONLY

    display.setup();
    display.prepare();
    
    // WiFi.mode(WIFI_STA);
    // delay(2000);
    // WiFi.begin("Phone", "abcdefgh");

    // do
    // {
    //     delay(1000);

    //     // DEBUGGING
    //     display.printf("Connecting to WiFi\n");
    //     display.display();
    //     Serial.println("Connecting to WiFi");
    
    // } while (WiFi.status() != WL_CONNECTED);

    // DEBUGGING
    display.clearDisplay();
    display.printf("Connected to WiFi");
    display.display();
    Serial.println("Connected to WiFi");

    // DEBUGGING
    delay(1000);
    display.clearDisplay();

}

void loop() {
    for (int i = 0; i < NUM_SOURCE_HISTORY; i++) {
        display.clearDisplay();
        updateSignals();
        if (isEmpty(wifiSignals, NUM_WIFI_SOURCES)) {
            startAlarm();
        }
        delay(1);   // short delay
    }
    stopAlarm();
    sendPosition();
}