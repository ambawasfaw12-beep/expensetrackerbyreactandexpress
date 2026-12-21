import express from "express"
import expenseConroller from "../controller/expensecontrollerPOST.js"
import authorizationmiddelWare from "../middleware/authorization.js"
import { getAllExpenses } from "../controller/expensecontrollerREST.js"

const expenseRouter = express.Router()

expenseRouter.post('/', authorizationmiddelWare, expenseConroller)
expenseRouter.get('/', authorizationmiddelWare, getAllExpenses)
//expenseRouter.get('/name', )
export default expenseRouter