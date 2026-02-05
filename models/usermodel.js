const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    username :{
        type : String,
        required : true,
        unique : true
    },
    firstname : {
        type : String,
        required : true
    },
    lastname : {
        type : String,
        required : true
    },  
    email : {
        type : String,
        required : true,
        unique : true
    },
    password : {
        type : String,
        required : true
    },
    role : {
        type : String,
        enum : ['Admin','student','teacher'],
        default : 'Admin'
    },
    standard_id :{
        type : mongoose.Schema.ObjectId ,
        ref : "standard",
        
    },
    subject :[{
        type : mongoose.Schema.ObjectId ,
        ref:'subjectModel'
    }] ,
    isDeleted :{
        type : Boolean ,
        default : false
    },
    deletedAt:{
        type : Date,
        default : null
    }
})

module.exports = mongoose.model("User",userSchema);
