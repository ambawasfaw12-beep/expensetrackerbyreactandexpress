import express, { json } from "express";
import registerController from "../controller/registercontroller.js";

const registerRouter = express.Router()

registerRouter.post('/', registerController) 


export default registerRouter