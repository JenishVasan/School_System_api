const mongoose = require("mongoose")


const subjectSchema = new mongoose.Schema({
    name : {
        type :String,
        required  : true
    },
    standardId :{
        type : mongoose.Schema.ObjectId ,
        ref : "standard",
        required : true
    }
})

const subjectModel = new mongoose.model("subjectModel" , subjectSchema)

module.exports = {subjectModel}