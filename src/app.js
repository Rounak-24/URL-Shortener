import express from 'express'
const app = express()
app.use(express.json())

const logRequest = (req,res,next)=>{
    console.log(`${new Date().toLocaleString()} request made to : ${req.originalUrl}`);
    next();
}
app.use(logRequest);

export {app}