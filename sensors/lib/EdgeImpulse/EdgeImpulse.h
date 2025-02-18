// OBSELETE FILE, NEED ONLY .H FILE NO CPP FILE

#include <Rimi-project-1_inferencing.h>
#include <PDM.h>

#define EI_CLASSIFIER_SLICES_PER_MODEL_WINDOW_ 1
#define EI_CLASSIFIER_SLICE_SIZE (EI_CLASSIFIER_RAW_SAMPLE_COUNT / EI_CLASSIFIER_SLICES_PER_MODEL_WINDOW_)

static void AIsetup(void);
static void AIloop(void);
static void pdm_data_ready_inference_callback(void);
static bool microphone_inference_start(uint32_t n_samples);
static bool microphone_inference_record(void);
static int microphone_audio_signal_get_data(size_t offset, size_t length, float *out_ptr);
static void microphone_inference_end(void);
void print_inference_result(ei_impulse_result_t result);