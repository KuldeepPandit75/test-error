// [ERR-CFG-05] Configuration Error: Invalid Jest testEnvironment and non-existent moduleNameMapper path
module.exports = {
  testEnvironment: "browser-invalid",
  moduleNameMapper: {
    "^@missing/(.*)$": "<rootDir>/nonexistent-dir/$1",
  },
  coverageThreshold: {
    global: {
      branches: 150,
    },
  },
};
