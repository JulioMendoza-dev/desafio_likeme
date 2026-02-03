const { Pool } = require("pg");

const pool = new Pool({
  user: "julio",
  host: "localhost",
  database: "likeme",
  password: "julio123",
  port: 5432,
});

module.exports = pool;
