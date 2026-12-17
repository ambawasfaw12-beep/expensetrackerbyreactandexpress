import sql  from "../config/databseconnection.js"

const loginModle = async (email, password)=>{
    const request = new sql.Request()

    return await request
          .input('email', sql.VarChar, email)
          .input('password', sql.VarChar, password)
          .query(`
             SELECT * FROM Users
             WHERE email = @email and password = @password
            `) 
}

export default loginModle