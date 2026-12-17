import express from 'express'
import dotenv from 'dotenv'
import {databaseConnection} from './config/databseconnection.js'

const app = express();
dotenv.config()


const port = process.env.PORT || 3000
databaseConnection()

app.listen(port,()=>{
    console.log(`Server is running on port ${port}`)
})