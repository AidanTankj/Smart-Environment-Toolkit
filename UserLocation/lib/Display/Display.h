/**
 * @file Display.h
 * @date 2024/10/27
 ********************/

#ifndef DISPLAY_H
#define DISPLAY_H

#include <Adafruit_GFX.h>
#include <Adafruit_SSD1306.h>

#define SCREEN_WIDTH 128    // OLED display width, in pixels
#define SCREEN_HEIGHT 64    // OLED display height, in pixels
#define OLED_RESET     -1   // Reset pin # 
#define SCREEN_ADDRESS 0x3C ///< See datasheet for Address; 0x3D for 128x64, 0x3C for 128x32

/**
 * @brief Allows the use of the onboard display
 * @details A helper class to help use the Adafruit_GFX and Adafruit_SSD1306 classes
 * @author Rimvydas Kersys
 */
class Display : public Adafruit_SSD1306 {
public:
    
    /**
     * @brief Display class constructor
     */
    Display() : Adafruit_SSD1306(SCREEN_WIDTH, SCREEN_HEIGHT, &Wire, OLED_RESET) {}
    
    /**
     * @brief initialises the display so that it is ready to be used
     * @note In the event that there is an error, the methods prevents the program from being used further
     */
    void setup() {
        if(!begin(SSD1306_SWITCHCAPVCC, SCREEN_ADDRESS)) {
            Serial.println(F("SSD1306 allocation failed"));
            return;
        }

        // init Adafruit
        display();
        delay(1000);

        clearDisplay();
    }
    
    /**
     * @brief prepares the display to print
     */
    void prepare() {
        clearDisplay();                 //clear OLED screen
        setTextSize(1);                 //Normal 1:1 pixel scale
        setTextColor(SSD1306_WHITE);    //Draw white text
        setCursor(0,0);                 //Start at top-left corner (Col=0, Row=0)
    }

    /**
     * @brief queues a string with a value to be printed
     * @param data float type value
     * @param str character array with a %f inside of it so that the data is correctly formatted
     */
    void data(float data, const char str[] = "") {
        // Serial.printf(str, data);
        this->printf(str, data);
    }

    /**
     * @brief queues a string with a value to be printed
     * @param data uint16_t type value
     * @param str character array with a %d inside of it so that the data is correctly formatted
     */
    void data(uint16_t data, const char str[] = "") {
        // Serial.println((String)data);
        this->printf(str, data);
    }

    /**
     * @brief queues a string with a value to be printed
     * @param data short type value
     * @param str character array with a %d inside of it so that the data is correctly formatted
     */
    void data(short data, const char str[] = "") {
        // Serial.println(String(data));
        this->printf(str, data);
    }

    /**
     * @brief queues a string with a value to be printed
     * @param str character array
     */
    void data(const char str[] = "") {
        // Serial.println(str);
        this->printf(str);
    }
};

#endif