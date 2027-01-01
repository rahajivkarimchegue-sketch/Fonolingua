// Jest setup for the Fonolingua test suite.
// The jest-expo preset provides the React Native environment;

jest.mock('@react-native-async-storage/async-storage', () =>
  require('@react-native-async-storage/async-storage/jest/async-storage-mock'),
);
