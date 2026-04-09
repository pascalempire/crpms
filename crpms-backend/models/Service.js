const mongoose = require('mongoose');
const ServiceSchema = new mongoose.Schema({
    serviceCode:{
        type:String,
        required:true,
        unique:true
    },
    serviceName:{
        type:String,
        required:true
    },
    servicePrice:{
        type:Number,
        required:true
    }},{
        timestamps:true
    }
)
module.exports =mongoose.model('Services',ServiceSchema);