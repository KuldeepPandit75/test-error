// Fixed: enabled ESM support and valid testEnvironment and moduleNameMapper
export default {
  ecmascript: true,
  testEnvironment: "jsdom",
  moduleNameMapper: {
    "^@/(.*)$": "<rootDir>/src/$1",
  },
  coverageThreshold: {
    global: {
      branches: 80,
    },
  },
};
