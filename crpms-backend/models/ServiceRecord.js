const mongoose =require('mongoose');
const ServiceRecordSchema=new mongoose.Schema({
    RecordNumber:{
        type:Number,
        required:true,
    },
    CarPlate:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'car',
        required:true
    },
    ServiceCode:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'Services',
        required:true
    },

    Servicedate:{
        type: Date,
        required:true,
        default:Date.now
    }},{
    timestamps:true
})
module.exports = mongoose.model('ServiceRecord',ServiceRecordSchema);