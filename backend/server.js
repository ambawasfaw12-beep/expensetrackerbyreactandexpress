//importing and load enviroment variables first 
import 'dotenv/config'

//then loading the core and loacal
import express from 'express'
import cors from 'cors'
import {databaseConnection} from './config/databseconnection.js'
import logger from './middleware/logger.js'
import loginRouter from './router/login.js'
import registerRouter from './router/register.js'
import expenseRouter from './router/expense.js'

//creting the instance and port configration 
const app = express();
const port = process.env.PORT || 5000

//then global middleware
app.use(cors())
app.use(express.json())
app.use(logger)

//then router
app.use('/login', loginRouter)
app.use('/register', registerRouter)
app.use('/expense', expenseRouter)

//then global error handler

// then databae connection and starting the server
databaseConnection()

app.listen(port,()=>{
    console.log(`Server is running on port ${port}`)
})