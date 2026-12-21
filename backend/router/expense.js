import express from "express"
import expenseConroller from "../controller/expensecontroller.js"
import authorizationmiddelWare from "../middleware/authorization.js"

const expenseRouter = express.Router()

expenseRouter.post('/', expenseConroller)

export default expenseRouter