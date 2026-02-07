import { Schema } from "mongoose";
import { model } from "mongoose";

const urlSchema = new Schema({
    shortId:{
        type:String,
        required:true,
        unique:true
    },
    redirectedURL:{      //Original Url
        type:String,
        required:true,
    },
    visitedHistory:[{
        _id:false,
        timestamp:{type:String}
    }]
},{timestamps:true})

const URL = model("url",urlSchema)
export {URL}