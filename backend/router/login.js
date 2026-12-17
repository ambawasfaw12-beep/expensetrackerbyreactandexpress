import express from "express";
import sql from '../config/databseconnection.js'

const loginRouter = express.Router()

loginRouter.post('/', async (req, res) => {

    try {
        const reqBody = req.body
        if (!reqBody.email || !reqBody.password) {
            res.json({
                message: "Invalid Input"
            })
        }
        const result = await sql.query(`SELECT * FROM Users 
                                WHERE email = '${reqBody.email}' and password = '${reqBody.password}'`)


        res.json(result.recordset)
    } catch (err) {
        console.log(err)
        res.json({
            message: err.message
        })
    }

})

export default loginRouter