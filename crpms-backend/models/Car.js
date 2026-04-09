const mongoose = require('mongoose');
const carSchema = new mongoose.Schema({
    plateNumber:{
        type: String,
        required:true,
        unique:true
    },
    type:{
    type: String,
    required:true,
    enum:['sedan','suv','hatchback','coupe','convertible','wagon','van','pickup']
    },
    Model:{
        type: String,
        required:true
    },
    ManufacturingYear:{
        type: Number,
        required:true
    },
    DriverPhone:{
        type: String,
    required:true
    },
    MechanicName:{
        type: String,
        required:true
    },
},{
    timestamps:true
}
);

module.exports = mongoose.model('car',carSchema);
    
