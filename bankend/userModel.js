const mongoose = require("mongoose");
 
const userSchema = new mongoose.Schema({
    name : {
        type : String,
        required : true
    },
    Phone : {
        type : Number,
        required : true
    },
    Service : {
        type : String,
        required : true
    },
    Experience : {
        type : String,
        required : true
    },
    Description : {
        type : String,
        required : true
    },
    Location : {
        type : String,
        required : true
    },
    VisitingPrice : {
        type : Number,
        required : true
    },
    MaxPrice : {
        type : Number,
        required : true
    },
    Status : {
        type : String,
        required : true
    }
})
const User = mongoose.model('user',userSchema)
module.exports = User;