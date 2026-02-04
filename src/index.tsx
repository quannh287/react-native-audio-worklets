import { NitroModules } from 'react-native-nitro-modules';
import type { AudioWorklets } from './AudioWorklets.nitro';

const AudioWorkletsHybridObject =
  NitroModules.createHybridObject<AudioWorklets>('AudioWorklets');

export function multiply(a: number, b: number): number {
  return AudioWorkletsHybridObject.multiply(a, b);
}
