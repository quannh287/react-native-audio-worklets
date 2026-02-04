import type { HybridObject } from 'react-native-nitro-modules';

export interface AudioWorklets
  extends HybridObject<{ ios: 'swift'; android: 'kotlin' }> {
  multiply(a: number, b: number): number;
}
