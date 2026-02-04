# react-native-audio-worklets

A high-performance audio recording and processing library for React Native. Powered by React Native Worklets, it enables real-time audio streaming and analysis on a dedicated thread, bypassing the JS Bridge to eliminate UI stuttering. Designed for low-latency tasks like real-time visualizers, AI processing, and long-duration recording.

## Installation


```sh
npm install react-native-audio-worklets react-native-nitro-modules

> `react-native-nitro-modules` is required as this library relies on [Nitro Modules](https://nitro.margelo.com/).
```


## Usage


```js
import { multiply } from 'react-native-audio-worklets';

// ...

const result = multiply(3, 7);
```


## Contributing

- [Development workflow](CONTRIBUTING.md#development-workflow)
- [Sending a pull request](CONTRIBUTING.md#sending-a-pull-request)
- [Code of conduct](CODE_OF_CONDUCT.md)

## License

MIT

---

Made with [create-react-native-library](https://github.com/callstack/react-native-builder-bob)
