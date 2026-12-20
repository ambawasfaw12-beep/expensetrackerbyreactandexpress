import sql from 'mssql'
import dotenv from 'dotenv'

dotenv.config()
let pool

const configration = {
    server: process.env.DB_SERVER,
    port: Number(process.env.DB_PORT),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_DATABASE,
    options: {
        encrypt: false,
        trustServerCertificate: true
    }
}

export const databaseConnection = async () => {
    try {
        if (!pool) {
            pool = await sql.connect(configration)
            console.log("DataBase is connected successfully! ")
        }
        return pool;
    } catch (err) {
        pool = undefined 
        console.log(err)
    }
}

export default sql