#include "light&Sound.h"
#include "Display.h"
#include "Buzzer.h"
#include "location.h"

// Function to set all LEDs to a specific color
void setAllLEDs(uint8_t red, uint8_t green, uint8_t blue, Adafruit_NeoPixel strip) {
    for (int pixel = 0; pixel < NUM_PIXELS; pixel++) { // for each pixel
        strip.setPixelColor(pixel, strip.Color(red, green, blue)); // it only takes effect if pixels.show() is called
    }
    strip.show();
    strip.clear();
}

// Function to blink red lights
void blinkRed(Adafruit_NeoPixel strip, bool isAuthorised) {
    while (isAuthorised) {
        // turn on all pixels to red at the same time for two seconds
        for (int pixel = 0; pixel < NUM_PIXELS; pixel++) { // for each pixel
            strip.setPixelColor(pixel, strip.Color(255, 0, 0)); // it only takes effect if pixels.show() is called
        }
        strip.show(); // Send the updated pixel colors to the LED strip
        delay(DELAY_INTERVAL); // Keep the red light on for a while

        // Turn off all pixels
        strip.clear(); // Clear all pixels (set to black/off)
        strip.show();  // Send the update to turn them off
        delay(DELAY_INTERVAL); // Keep the LEDs off for a while

    }
}

// Change pin lights according to 
// void greenLight(Adafruit_NeoPixel strip, String type) {
//     switch (type) {
    
//     }
// }


/**
 * Starts an alarm on the PICO
 */
void startAlarm(int buzzerTone, Display display, Buzzer buzzer) {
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
void stopAlarm(Display display, Buzzer buzzer) {
    display.prepare();
    display.display();
    buzzer.stop();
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


void gerald(Adafruit_NeoPixel strip) {
    // turn pixels to green one by one with delay between each pixel
    for (int pixel = 0; pixel < NUM_PIXELS; pixel++) { // for each pixel
        strip.setPixelColor(pixel, strip.Color(255, 0, 0)); // it only takes effect if pixels.show() is called
        strip.show();   // send the updated pixel colors to the WS2812B hardware.
        delay(DELAY_INTERVAL); // pause between each pixel
        strip.clear();

        strip.setPixelColor(pixel, strip.Color(255, 255, 0)); // it only takes effect if pixels.show() is called
        strip.show();   // send the updated pixel colors to the WS2812B hardware.
        delay(DELAY_INTERVAL); // pause between each pixel
        strip.clear();

        strip.setPixelColor(pixel, strip.Color(0,255, 0)); // it only takes effect if pixels.show() is called
        strip.show();   // send the updated pixel colors to the WS2812B hardware.
        delay(DELAY_INTERVAL); // pause between each pixel
        strip.clear();
    }

    // turn off all pixels for two seconds
    strip.clear();
    strip.show(); // send the updated pixel colors to the WS2812B hardware.
    delay(2000);     // off time

    // turn on all pixels to red at the same time for two seconds
    for (int pixel = 0; pixel < NUM_PIXELS; pixel++) { // for each pixel
        strip.setPixelColor(pixel, strip.Color(80, 200, 140)); // it only takes effect if pixels.show() is called
    }
    strip.show(); // send the updated pixel colors to the WS2812B hardware.
    delay(2000);     // on time

    // turn off all pixels for one seconds
    strip.clear();
    strip.show(); // send the updated pixel colors to the WS2812B hardware.
    delay(2000);   
}
