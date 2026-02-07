import mongoose from "mongoose";
import dotenv from "dotenv"
dotenv.config()

const conncetDB = async ()=>{
    try{
        const connectionInstance = await mongoose.connect(process.env.MONGODB_URI)
        console.log(`Connected to ${connectionInstance.connection.host}`)
    }catch(err){
        console.log(`Error occured while connecting DB`)
        process.exit(1)
    }
}

export {conncetDB}