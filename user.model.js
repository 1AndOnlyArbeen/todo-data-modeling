import mongoose from 'mongoose'

const userSchema = new mongoose.Schema ({
userName:{
    type: String,
    required : true, 
    lowerCase: true,
    unique: true,

},
email:{
    type: String, 
    require: [true,'email is require'], 
    lowercase: true,
    unique: true, 
},
password: {
    type: String,
    require: [true, 'passowrd is require' ]

}

},{timestamps:true})

export const User = mongoose.model("User",userSchema)