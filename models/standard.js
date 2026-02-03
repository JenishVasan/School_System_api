const mongoose = require("mongoose")


const standardSchema = new mongoose.Schema({
    standard :{
        type : Number ,
        required : true
    },
    
})

const standardModel = new mongoose.model("standard" , standardSchema)

module.exports = {standardModel}