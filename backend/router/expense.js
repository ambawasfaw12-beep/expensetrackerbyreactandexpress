import express from "express"
import expenseConroller from "../controller/expensecontroller.js"
import authorizationmiddelWare from "../middleware/authorization.js"

const expenseRouter = express.Router()

expenseRouter.post('/', authorizationmiddelWare, expenseConroller)

export default expenseRouter