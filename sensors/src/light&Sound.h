#include <Adafruit_NeoPixel.h>

#define PIN_WS2812B  6  // The ESP8266 pin that connects to WS2812B
#define NUM_PIXELS   3  // The number of LEDs (pixels) on WS2812B
#define DELAY_INTERVAL 500
#define FINDING_TRIES 5
#define LOCATION "Newcastle Airport"

void setAllLEDs(uint8_t red, uint8_t green, uint8_t blue, Adafruit_NeoPixel strip);
void blinkRed(Adafruit_NeoPixel strip);
void gerald(Adafruit_NeoPixel strip);