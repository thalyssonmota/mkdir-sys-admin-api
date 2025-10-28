const pg = require("pg")

const db = new pg.Pool({
  connectionString: "postgresql://postgres.miuopqmycbenlnaylivn:6394Mot@6@aws-1-us-east-2.pooler.supabase.com:5432/postgres"
})


module.exports = db;