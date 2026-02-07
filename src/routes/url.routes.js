import {Router} from "express";
import { generateNewShortURL, redirectURL,getAnalytics } from "../controllers/url.controller.js";
const URLRouter = Router()

URLRouter.get('/redirect-url/:shortId',redirectURL) 
URLRouter.get('/url-analytics/:shortId',getAnalytics) 
URLRouter.post('/short-url',generateNewShortURL)

export {URLRouter}