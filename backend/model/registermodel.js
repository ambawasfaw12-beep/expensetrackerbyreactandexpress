import sql from "../config/databseconnection.js"

const registerModel = async(email, password, userName, role)=>{
    const request = new sql.Request()

    return await request
    .input('email', sql.VarChar, email)
    .input('password', sql.VarChar, password)
    .input('userName', sql.VarChar, userName)
    .input('role', sql.VarChar, role)
    .query(`
        INSERT INTO Users
        VALUES(
        @email,
        @password,
        @userName,
        @role
        )`)
}

export default registerModel