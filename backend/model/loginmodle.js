import sql, {databaseConnection} from "../config/databseconnection.js"

const loginModle = async (email, password) => {
    const pool = await databaseConnection()

    const request = new sql.Request(pool)

    return await request
        .input('email', sql.VarChar, email)
        .input('password', sql.VarChar, password)
        .query(`
             SELECT * FROM Users
             WHERE email = @email and password = @password
            `)
}

export default loginModle