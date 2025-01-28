#include "redLight.h"

// Function to set all LEDs to a specific color
void setAllLEDs(uint8_t red, uint8_t green, uint8_t blue, Adafruit_NeoPixel strip) {
    for (int i = 0; i < NUM_PIXELS; i++) {
        strip.setPixelColor(i, strip.Color(red, green, blue));
    }
    strip.show();
}

// Function to blink red lights
void blinkRed(int delayTime, Adafruit_NeoPixel strip) {
    setAllLEDs(255, 0, 0, strip); // Set all LEDs to red
    delay(delayTime);      // Wait for the specified delay
    setAllLEDs(0, 0, 0, strip);   // Turn off all LEDs
    delay(delayTime);      // Wait for the specified delay
}
