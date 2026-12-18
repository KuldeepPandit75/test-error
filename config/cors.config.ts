// [ERR-CFG-09] Configuration Error: Wildcard origin '*' combined with credentials: true & invalid HTTP method
export const corsConfig = {
  origin: "*",
  credentials: true,
  methods: ["GET", "POST", "FETCHH"],
  maxAge: -10,
};
