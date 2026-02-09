import mongoose from "mongoose";

const jobschema =new mongoose.Schema({
    title : {
        type:String,
        required:true
    },
    description :{
        type:String,
    },
    salary :{
        type:Number,
        required:true
    },
    location :{
        type:String,
        required:true
    },
    jobType :{
        type:String,
        required:true
    },
    position:{
        type:Number,
        required:true
    },
    company:{
        type:mongoosse.Schema.Types.ObjectId,
        ref:"Company",
        required:true
    },
    created_by:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },
    applicatons:[
        {
            type:mongoose.Schema.Types.ObjectId,
            ref:"Application",
        }
    ]
},{timestamps:true});


export const job = mongoose.model("Job",jobschema);


    