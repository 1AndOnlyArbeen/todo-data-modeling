import mongoose, { mongo } from "mongoose";

const subToDoSchema = new mongoose.Schema({
    content:{
        type: String, 
        require: true,
    },
    complete:{
        type:String,
        default: Boolean, 
    },
    createdBy:{
        type: mongoose.Schema.Types.ObjectId,
        ref:"User"
    },

},{timestamps:true

})

export const SubToDo = mongoose.model("SubToDo",subToDoSchema)