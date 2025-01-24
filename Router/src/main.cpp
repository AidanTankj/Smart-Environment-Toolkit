#include <Arduino.h>
#include <WiFi.h>

String status = "Connected";

const char *ap_ssid = "PicoW-R";    //Access Point SSID
const char *ap_password= "123456789"; //Access Point Password

uint8_t max_connections=1;//Maximum Connection Limit for AP

//Hotspot
IPAddress ap_IP(192, 168, 10, 1);  // Set your desired static IP address
IPAddress ap_gateway(192, 168, 10, 1);   // Usually the same as the IP address
IPAddress ap_subnet(255, 255, 255, 0);
int ap_port = 5263;

IPAddress IP;

//Specifying the Webserver instance to connect with HTTP Port: 80
WiFiServer server(5263);
 
void setup() {
  //Start the serial communication channel
  Serial.begin(115200);
  // Do not wait for serial port to open, will not work if not connected to a computer
  // while (!Serial); // Wait untill serial is available
  Serial.println();
 
  WiFi.mode(WIFI_AP);
  WiFi.setHostname("PicoW2");
  WiFi.softAPConfig(ap_IP, ap_gateway, ap_subnet);  // Configure static IP
   
  //Setting the AP Mode with SSID, Password, and Max Connection Limit
  if(WiFi.softAP(ap_ssid,ap_password,4,false,max_connections)==true)
  {
    Serial.print("Access Point is Created with SSID: ");
    Serial.println(ap_ssid);
    Serial.print("Max Connections Allowed: ");
    Serial.println(max_connections);
    Serial.print("Access Point IP: ");
    Serial.println(WiFi.softAPIP());
  }
  else
  {
    Serial.println("Unable to Create Access Point");
  }
  
  //Starting the Server
  server.begin();

  Serial.println("Base Station Started");
  Serial.println();
  Serial.println();
  // Inbuilt LED on when the "router" is started.
  pinMode(LED_BUILTIN, OUTPUT);
  digitalWrite(LED_BUILTIN, HIGH);
}

void loop(){
  WiFiClient client = server.accept();                  // listen for incoming clients
  if (client) {                                        // if you get a client....                              
    Serial.println("Client Connected...");
    while (client.connected())                        // loop while the client's connected
    { 
      if (client.available()) 
      {                                                // if there's bytes to read from the client,
        Serial.println(client.readStringUntil('\n'));  // print it out the serial monitor
        while(client.read()>0);                        // clear the wifi receive area cache
      
      client.flush();
      }
    }
    
    client.stop();                                     // stop the client connecting.
    Serial.println("Client Disconnected.");
  }
}
