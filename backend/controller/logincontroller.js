import sql from "../config/databseconnection.js"

const loginController = async (req, res) => {
    try {
        const reqBody = req.body
        if (!reqBody.email || !reqBody.password) {
          return res.json({
                message: "Invalid Input"
            })
        }

        const result = await sql.query(`SELECT * FROM Users
                                 WHERE email = '${reqBody.email}' and
                                 password = '${reqBody.password}'`)
        if(result.recordset.length === 0){
          return  res.json({
                message: []
            })
        }
         
        return res.json({
            message : result.recordset
        })
        
    }
    catch (err) {
        console.log(err)
        return res.json({
            message :"Server error"
        })
    }
}

export default loginController