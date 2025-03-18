#include <Arduino.h>
#include <PDM.h>
#include "Wire.h"
#include "SPI.h"

#include "Display.h"

#include "SD.h"

// PDM mic parameters
#define BIT_PER_SAMPLE 16
#define RECORD_TIME 10      // 10 seconds

#define RECORDING_TIME 10000    // 15 seconds?
#define FILE_BASE_NAME "Noise"  // base name for audio files

#define REDButton 12
#define BLACKButton 13

Display display;
static const char channels = 1; // number of output channels
static const int frequency = 16000; // frequency/sample rate

int duration = RECORDING_TIME/1000; //recording duration in seconds
unsigned long startMillis = 0;  // start time for recording

short sampleBuffer[256];    // Buffer to read samples into
volatile int samplesRead;   // Number of audio samples read
int recordingStatus = 0;    // Track recording status

char fileName[] = FILE_BASE_NAME "00.wav";
const uint8_t BASE_NAME_SIZE = sizeof(FILE_BASE_NAME) - 1;

void redButtonPressed() {
    if (recordingStatus == 0) {
        recordingStatus = 1;
    }
}

// DOES NOTHING
void blackButtonPressed() {
    return;
}

void onPDMdata() {
    int bytesAvailable = PDM.available();

    PDM.read(sampleBuffer, bytesAvailable);
    samplesRead = bytesAvailable / 2;
}

bool createWavFile(const char* aFilename, uint32_t duration, uint16_t num_channels, const uint32_t sampling_rate, uint16_t bits_per_sample) {
    uint32_t data_size = sampling_rate * num_channels * bits_per_sample * duration / 8;

    File new_audio_file = SD.open(aFilename, FILE_WRITE);
    if (new_audio_file == NULL) {
        Serial.println("Unable to open " + String(aFilename) + " to create wav header.");
        return false;
    }

    /* ****************** Add ".wav" HEADER PARAMS *********************/
    uint8_t CHUNK_ID[4] = {'R', 'I', 'F', 'F'};
    new_audio_file.write(CHUNK_ID, 4);

    uint32_t chunk_size = data_size +36;
    uint8_t CHUNK_SIZE[4] = {chunk_size, chunk_size >> 8, chunk_size >> 16, chunk_size >> 24};
    new_audio_file.write(CHUNK_SIZE, 4);

    uint8_t FORMAT[4] = {'W', 'A', 'V', 'E'};
    new_audio_file.write(FORMAT, 4);

    uint8_t SUBCHUNK_1_ID[4] = {'f', 'm', 't', ' '};
    new_audio_file.write(SUBCHUNK_1_ID, 4);

    uint8_t SUBCHUNK_1_SIZE[4] = {0x10, 0x00, 0x00, 0x00};
    new_audio_file.write(SUBCHUNK_1_SIZE, 4);

    uint8_t AUDIO_FORMAT[2] = {0x01, 0x00};
    new_audio_file.write(AUDIO_FORMAT, 2);

    uint8_t NUM_CHANNELS[2] = {num_channels, num_channels >> 8};
    new_audio_file.write(NUM_CHANNELS, 2);

    uint8_t SAMPLING_RATE[4] = {sampling_rate, sampling_rate >> 8, sampling_rate >> 16, sampling_rate >> 24};
    new_audio_file.write(SAMPLING_RATE, 4);

    uint32_t byte_rate = num_channels * sampling_rate * bits_per_sample / 8;
    uint8_t BYTE_RATE[4] = {byte_rate, byte_rate >> 8, byte_rate >> 16, byte_rate >> 24};
    new_audio_file.write(BYTE_RATE, 4);

    uint16_t block_align = num_channels * bits_per_sample / 8;
    uint8_t BLOCK_ALIGN[2] = {block_align, block_align >> 8};
    new_audio_file.write(BLOCK_ALIGN, 2);

    uint8_t BITS_PER_SAMPLE[2] = {bits_per_sample, bits_per_sample >> 8};
    new_audio_file.write(BITS_PER_SAMPLE, 2);

    uint8_t SUBCHUNK_2_ID[4] = {'d', 'a', 't', 'a'};
    new_audio_file.write(SUBCHUNK_2_ID, 4);

    uint8_t SUBCHUNK_2_SIZE[4] = {data_size, data_size >> 8, data_size >> 16, data_size >> 24};
    new_audio_file.write(SUBCHUNK_2_SIZE, 4);

    new_audio_file.close();
    return true;
}

void microphoneRecord() {
    
    // Create new filename
    while (SD.exists(fileName)) {
        if (fileName[BASE_NAME_SIZE + 1] != '9') {
            fileName[BASE_NAME_SIZE + 1]++;
        } else if (fileName[BASE_NAME_SIZE] != '9') {
            fileName[BASE_NAME_SIZE + 1] = '0';
            fileName[BASE_NAME_SIZE]++;
        } else {
            Serial.println(F("Can't create file name"));
            return;
        }
    }

    // Add wav header to the file
    if (!createWavFile(fileName, duration, 1, frequency, BIT_PER_SAMPLE)) {
        Serial.println("Unable to create header for .wav file");
        return;
    }

    // Open created .wav file to add PCM data
    File audio_file = SD.open(fileName, FILE_WRITE);
    if (audio_file == NULL) {
        Serial.println("Failed to create .wav file");
        return;
    }

    // open it again??? - not implemented

    // data size in bytes
    uint32_t data_size = frequency * BIT_PER_SAMPLE * duration / 8;

    display.prepare();
    display.println("Recording for:");
    display.print(String(duration));
    display.print(" seconds");
    display.display();

    startMillis = millis(); // set recording start time
    while((millis() - startMillis) <= RECORDING_TIME) {
        // wait for audio samples to be read
        if (samplesRead) {
            audio_file.write((uint8_t*)sampleBuffer, 128);
        }
        samplesRead = 0;
    }
    recordingStatus = 0;
    display.clearDisplay();
    display.println("Finished Recording");
    display.display();
}

void setup() {
    Wire.begin();
    Serial.begin(115200);

    display.setup();

    pinMode(REDButton, INPUT);
    pinMode(BLACKButton, INPUT);

    attachInterrupt(REDButton, redButtonPressed, CHANGE);
    attachInterrupt(BLACKButton, blackButtonPressed, CHANGE);

    display.prepare();

    PDM.onReceive(onPDMdata);

    if (!PDM.begin(channels, frequency)) {
        display.println("FAILED TO START PDM");
        display.display();
        while(1);
    }

    if (!SD.begin(SS)) {
        display.println("SD CARD FAILED");
        display.display();
        while(1);
    }

}

void loop() {
	if (recordingStatus == 1) {
        for (int i = 0; i < 10; i++)
            microphoneRecord();
    }
}