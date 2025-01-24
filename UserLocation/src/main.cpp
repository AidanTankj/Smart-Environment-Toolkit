#include <Arduino.h>
#include "WiFi.h"
#include <Adafruit_GFX.h>       //OLED display support library
#include <Adafruit_SSD1306.h>   //OLED display library
#include <HTTPClient.h>

//-- defines OLED screen dimensions ---
#define SCREEN_WIDTH 128 // OLED display width, in pixels
#define SCREEN_HEIGHT 64 // OLED display height, in pixels
#define OLED_RESET    -1 // Reset pin # 
#define SCREEN_ADDRESS 0x3C //OLED I2C address

const int USER_ID = 2;

//creates OLED display object "display"
Adafruit_SSD1306 display(SCREEN_WIDTH, SCREEN_HEIGHT, &Wire, OLED_RESET);

int loopStep = 0;

const int NUM_WIFI_SOURCES = 6;
const int NUM_SOURCE_HISTORY = 10;

int wifiSignals[NUM_WIFI_SOURCES][NUM_SOURCE_HISTORY] = {0};
int closestStations[3]   = {-1, -1, -1};

String getTime();

void updateSignals() {
  // TODO : Move scanning out of "displaying" system
  // - Update signals continously, shifting value
  // - Every so often, update display to given average DB
  // - After this, conversion of dB to relative distance
  // - This allows for triangulation using co-ordiante system in conjunction with website
  // - (Decide whether this calculation is done on arduino, or on VPS server-side for display.)

  int n = WiFi.scanNetworks();
  for (int i = 0; i < n; ++i) {
    String name = String(WiFi.SSID(i));
    if (name.startsWith("SATB074")) {
      long id = name.substring(8).toInt() - 1;

      int volume = WiFi.RSSI(i);

      for (int j = 0; j < 9; j++) {
        wifiSignals[id][j] = wifiSignals[id][j+1];
      }
      wifiSignals[id][9] = volume;
    }
  }
}

float* calculatePosition() {
  static float position[2] = {0.0, 0.0};

  // Get the loudest 3 basestations by averaging each signal strength
  int topIndexes[3] = {-1, -1, -1};
  float topAverages[3] = {-1000.0, -1000.0, -1000.0};

  for (int i = 0; i < NUM_WIFI_SOURCES; ++i) {
    float sum = 0.0;
    for (int j = 0; j < NUM_SOURCE_HISTORY; ++j) {
      sum += wifiSignals[i][j];
    }
    float average = sum / NUM_SOURCE_HISTORY;

    for (int k = 0; k < 3; ++k) {
      if (average > topAverages[k]) {
        for (int l = 2; l > k; --l) {
          topAverages[l] = topAverages[l - 1];
          topIndexes[l] = topIndexes[l - 1];
        }
        topAverages[k] = average;
        topIndexes[k] = i;
        break;
      }
    }
  }


  Serial.println("Top 3:");
  for (int i = 0; i < 3; ++i) {
    Serial.print(topIndexes[i] + 1);
    Serial.print(" ");
    Serial.println(topAverages[i]);
  }

  // Convert dB values to relative distances
  float distances[3];
  for (int i = 0; i < 3; ++i) {
    distances[i] = pow(10, (topAverages[i] / -20.0));
  }

  Serial.println("Translated Distances:"); 
  for (int i = 0; i < 3; ++i) {
    Serial.print(distances[i]);
    Serial.print(" ");
  }
  Serial.println("");

  // Relative base station positions
  float basePositions[3][2] = {
    {0.0, 0.0},
    {1.0, 0.0},
    {0.0, 1.0}
  };

  // Find the largest distance
  float maxDistance = distances[0];
  for (int i = 1; i < 3; i++) {
      if (distances[i] > maxDistance) {
          maxDistance = distances[i];
      }
  }

  // Normalize distances
  float normalizedDistances[3];
  for (int i = 0; i < 3; i++) {
      distances[i] = distances[i] / maxDistance;
  }


  // Trilateration to calculate position
  float A = 2 * (basePositions[1][0] - basePositions[0][0]);
  float B = 2 * (basePositions[1][1] - basePositions[0][1]);
  float C = distances[0] * distances[0] - distances[1] * distances[1] - basePositions[0][0] * basePositions[0][0] + basePositions[1][0] * basePositions[1][0] - basePositions[0][1] * basePositions[0][1] + basePositions[1][1] * basePositions[1][1];
  float D = 2 * (basePositions[2][0] - basePositions[1][0]);
  float E = 2 * (basePositions[2][1] - basePositions[1][1]);
  float F = distances[1] * distances[1] - distances[2] * distances[2] - basePositions[1][0] * basePositions[1][0] + basePositions[2][0] * basePositions[2][0] - basePositions[1][1] * basePositions[1][1] + basePositions[2][1] * basePositions[2][1];

  // Serial.print("A: ");
  // Serial.println(A);
  // Serial.print("B: ");
  // Serial.println(B);
  // Serial.print("C: ");
  // Serial.println(C);
  // Serial.print("D: ");
  // Serial.println(D);
  // Serial.print("E: ");
  // Serial.println(E);
  // Serial.print("F: ");
  // Serial.println(F);

  position[0] = (C * E - F * B) / (E * A - B * D);
  position[1] = (C * D - A * F) / (B * D - A * E);

  // Serial.print("X: ");
  // Serial.println(position[0]);
  // Serial.print("Y: ");
  // Serial.println(position[1]);

  for (int i = 0; i < 3; ++i) {
    closestStations[i] = topIndexes[i];
  }

  return position;
}

const String timeUrl =                      "http://lanc.site/time.php";
const String fireStoreUrl =                 "https://firestore.googleapis.com/v1/projects/scc330-fab3a/databases/(default)/documents/locationSensor";

void sendPosition() {
    float* position = calculatePosition();

    WiFiClientSecure client;
    client.setInsecure();
    HTTPClient http;
    http.begin(client, fireStoreUrl);

    http.addHeader("Content-Type", "application/json");
    http.setTimeout(10000);

    String time = getTime();

    String payload = "{";
    payload += "\"fields\": {";
    payload += "\"baseA\": {\"integerValue\": " + String(closestStations[0] + 1) + "},";
    payload += "\"baseB\": {\"integerValue\": " + String(closestStations[1] + 1) + "},";
    payload += "\"baseC\": {\"integerValue\": " + String(closestStations[2] + 1) + "},";
    payload += "\"x\": {\"doubleValue\": " + String(position[0]) + "},";
    payload += "\"y\": {\"doubleValue\": " + String(position[1]) + "},";
    payload += "\"userId\": {\"integerValue\": \"" + String(USER_ID) + "\"},";
    payload += "\"time\": {\"stringValue\": \"" + time + "\"}";

    payload += "}}";  

    int httpCode = http.POST(payload);
    if (httpCode > 0) {
        String response = http.getString();
        // Serial.println(httpCode);
        Serial.println(response);
    } else {
        Serial.println("Error on HTTP request");
    }
}

void setup(){
    Serial.begin(115200);
    WiFi.mode(WIFI_STA);

    delay(2000);
    WiFi.begin("LOCATIONWIFI1", "broadbent");

    while (WiFi.status() != WL_CONNECTED) {
      delay(1000);
      Serial.println("Connecting to WiFi...");
    }

    Serial.println("Connected to WiFi");

    // config.api_key = "AIzaSyCuaUxfFgB1kecgPInSkfDYjLO6uSGq7cc";
    // config.database_url = "https://scc330-fab3a.firebaseio.com";

    // auth.user.email = "scc330.g5@gmail.com";
    // auth.user.password = "Group5!!!";

    // Serial.println("Connecting to Firebase");
    // Firebase.begin(&config, &auth);
    // Serial.println("Finished beginning");
    // Firebase.reconnectWiFi(true);

    // if (Firebase.ready()) {
    //   Serial.println("Connected to Firebase");
    // } else {
    //   Serial.println("Failed to connect to Firebase");
    // }

    // initializes OLED display 
    if(!display.begin(SSD1306_SWITCHCAPVCC, SCREEN_ADDRESS)) 
    {
      Serial.println(F("SSD1306 allocation failed"));
      for(;;); // Don't proceed, loop forever
    }

     // OLED display library initializes this with an Adafruit splash screen.
     display.display();    //this function must be called at the end of display statements
     delay(2000);          // pauses for 2 seconds

     // clears the display buffer
     display.clearDisplay();
}

void loop() {
    loopStep++;

    display.clearDisplay();                 //clears OLED screen
    display.setTextSize(1);                 //Normal 1:1 pixel scale
    display.setTextColor(SSD1306_WHITE);    //Draw white text
    display.setCursor(0,0);                //sets cursor to Col = 0, Row = 0
    // displayWiFiNets();
    updateSignals();
    if (loopStep % 10 == 0) {
      Serial.println("Sending current position");
      sendPosition();
    }
    delay(1);
}

String getTime(){
    
    if(WiFi.status() != WL_CONNECTED)
        return "";
    HTTPClient http;
    http.begin(timeUrl);
    int httpResp = http.GET();
    if(httpResp > 0)
    {
        String time = http.getString();
        Serial.print(time);
        return time;
    }
    else{
        Serial.print("HTTP Error:");
        Serial.println(httpResp);
    }
    return "";
}