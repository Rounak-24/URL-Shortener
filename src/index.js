import {app} from './app.js'
import { conncetDB } from './db/index.js'
import { URLRouter } from './routes/url.routes.js'
import dotenv from 'dotenv'
dotenv.config()

conncetDB().then(()=>{
    app.on('error',(err)=>{
        console.log(`Error: ${err}`)
        throw err
    })
    app.listen(process.env.PORT,()=>{
        console.log(`App listening on port ${process.env.PORT}`)
    })
    
}).catch((err)=>{
    console.log(`Error occured while connecting to DB, err: ${err}`)
})

app.get('/healthcheck',(req,res)=>{
    res.send('Server is Live!')
})

app.use('/url',URLRouter)



