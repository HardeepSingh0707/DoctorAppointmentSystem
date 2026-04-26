import mongoose from "mongoose";
const appointmentSchema = new mongoose.Schema({
name:{
    type: String,
    required: true
},
email:{
    type:String,
    required: true
},
phone:{
    type: String,
    required: true
},
department:{
    type: String,
    Enum: ['Cardiology', 'Neurology', 'Orthopedics', 'Dermatology', 'Pediatrics', 'Emergency Care'],
    required: true
},
doctor:{
    type: String,
    
},
date:{
    type: Date,
    required: true

},
time:{
    type: String,
    required: true      
},
message:{
    type: String

}

});

export default mongoose.model("Appointment", appointmentSchema);