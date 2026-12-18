// [ERR-CFG-08] Configuration Error: Invalid database pool limits and SSL mode
export const databaseConfig = {
  host: "localhost",
  port: 5432,
  maxConnections: -5,
  idleTimeoutMs: -100,
  sslMode: "invalid_ssl_mode",
};
