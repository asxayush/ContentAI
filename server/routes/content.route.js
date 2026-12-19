import express from 'express'
import { isAuth } from "../middleware/isAuth.js";
import { generateContent } from '../controllers/content.controller.js';

const contentRouter = express.Router()

contentRouter.post("/generate", isAuth, generateContent)

export default contentRouter