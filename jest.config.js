module.exports = {
  preset: 'react-native',
  transform: {
    '^.+\\.(ts|tsx)$': 'babel-jest',
  },
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/src/$1',
  },
  setupFiles: ['./jest.setup.js'],
  transformIgnorePatterns: [
    'node_modules/(?!(react-native|@react-native|@react-navigation|@react-native-async-storage|react-native-reanimated|react-native-gesture-handler|react-native-screens|react-native-safe-area-context|@reduxjs/toolkit|react-redux|redux-persist|immer|reselect|redux|redux-thunk)/)',
  ],
  testPathIgnorePatterns: ['/node_modules/'],
  roots: ['<rootDir>/src'],
  moduleFileExtensions: ['ts', 'tsx', 'js', 'jsx', 'json', 'node'],
};
