import pg from 'pg'
import dotenv from 'dotenv'

dotenv.config()

const pool = new pg.Pool({
    user : process.env.db_user,
    host : process.env.db_host,
    database : process.env.db_name,
    password : process.env.db_password,
    port : Number(process.env.db_PORT)
})

export default pool