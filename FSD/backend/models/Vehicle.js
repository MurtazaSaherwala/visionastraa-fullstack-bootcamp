const mongoose = require("mongoose");

const vehicleSchema = new mongoose.Schema({
    VIN : {
        type : String,
        required : [true,"VIN is Required"],
        unique : true,
        uppercase : true,
        trim : true,
        validate : {
            validator : function(v) {
                return v.length === 17;
            },
            message : "VIN mus be 17 characters exactly"
        }
    },

    model : {
        type : String
    },

    current_loc : {
        type : String
    },

    battery_percentage : {
        type : Number,
        required : true,
        min : [0, "Battery cannot be less than 0"],
        max : [100, "Battery cannot be more than 100"]
    },

    battery_history :[
        {
            percentage : Number,
            recordedAt : {
                type : Date,
                default : Date.now
            }
        }
    ]
}, {timestamps: true})


module.exports = mongoose.model("Vehicle", vehicleSchema);