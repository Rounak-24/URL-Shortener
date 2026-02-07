import {ApiError} from "../utils/ApiError.js";
import {ApiResponse} from "../utils/ApiResponse.js";
import {asyncHandler} from "../utils/asyncHandler.js";
import { nanoid } from "nanoid";
import { URL } from "../models/url.model.js";

const generateNewShortURL = asyncHandler(async (req,res)=>{
    const { url } = req.body
    if(!url){
        return res.status(400).json(
            new ApiError(400,"No URL has been provided")
        )
    }

    const findURL = await URL.findOne({redirectedURL:url})
    if(findURL) return res.status(401).json(
        new ApiError(401,"URL has been shortened previously!")
    )

    const shortId = nanoid(8)
    const newURL = new URL({
        shortId:shortId,
        redirectedURL:url,
        visitedHistory:[]
    })

    await newURL.save()
    return res.status(200).json(
        new ApiResponse(200,newURL,"URL has been shortened")
    )
})

const redirectURL = asyncHandler(async (req,res)=>{
    const { shortId } = req.params
    if(!shortId){
        return res.status(400).json(
            new ApiError(400,"ShortId is required!")
        )
    }

    const findURL = await URL.findOneAndUpdate({shortId:shortId},{
        $push:{
            visitedHistory:{
                timestamp: new Date().toLocaleString()
            }
        }
    }).select('-__v -shortId')

    if(!findURL) return res.status(404).json(
        new ApiError(404,"ShortId not found!")
    )

    res.redirect(findURL.redirectedURL)
})

const getAnalytics = asyncHandler(async (req,res)=>{
    const { shortId } = req.params
    if(!shortId){
        return res.status(400).json(
            new ApiError(400,"ShortId is required!")
        )
    }

    const findURL = await URL.findOne({shortId:shortId}).select('-__v -redirectedURL -createdAt -updatedAt')

    res
    .status(200)
    .json(
        new ApiResponse(200,{visitedAnalytics:findURL.visitedHistory?.length},"Analytics has been fetched successfully")
    )
})

export{
    generateNewShortURL,
    redirectURL,
    getAnalytics
}