#include <jni.h>
#include "audioworkletsOnLoad.hpp"

JNIEXPORT jint JNICALL JNI_OnLoad(JavaVM* vm, void*) {
  return margelo::nitro::audioworklets::initialize(vm);
}
