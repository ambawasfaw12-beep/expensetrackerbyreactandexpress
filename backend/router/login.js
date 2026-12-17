import express from "express";
import loginController from "../controller/logincontroller.js";

const loginRouter = express.Router()

loginRouter.post('/', loginController) 

export default loginRouter