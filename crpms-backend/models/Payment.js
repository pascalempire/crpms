const mongoose = require('mongoose');
const paymentschema = new mongoose.Schema({
    paymentNumber:{
        type:Number,
        required:true
    },
    amountpaid:{
        type:Number,
        required:true
    },
    paymentDate:{
        type:Date,
        required:true,
        default:Date.now
    }

})
module.exports = mongoose.model('Payment',paymentschema);
