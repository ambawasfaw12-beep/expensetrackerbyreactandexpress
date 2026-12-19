import express, { json } from "express";
import registerController from "../controller/registercontroller.js";
import sql from "../config/databseconnection.js";

const registerRouter = express.Router()

registerRouter.post('/', registerController) 


export default registerRouter