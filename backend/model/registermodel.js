import sql, { databaseConnection } from "../config/databseconnection.js"

const registerModel = async (email, password, userName) => {
    const pool = await databaseConnection()

    const request = new sql.Request(pool)

    return await request
        .input('email', sql.VarChar, email)
        .input('password', sql.VarChar, password)
        .input('userName', sql.VarChar, userName)
        .query(`
        INSERT INTO  Users(email, password, userName)
        VALUES(
        @email,
        @password,
        @userName
        )`)
}

export default registerModel