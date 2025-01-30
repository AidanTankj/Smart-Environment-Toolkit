/**
 * @file Buzzer.h
 * @date 2025/01/28
 ********************/

#ifndef BUZZER_H
#define BUZZER_H

#include <Arduino.h>

#define BUZZER 7    // Buzzer to arduino pin 9

class Buzzer {
public:
    Buzzer() {
        pinMode(BUZZER, OUTPUT);
    }

    /**
     * @brief starts playing a constant tone
     */
    void playTone(int freq) {
        tone(BUZZER, freq);
    }

    /**
     * @brief Stops any noise
     */
    void stop() {
        noTone(BUZZER);
    }

private:

};

#endif