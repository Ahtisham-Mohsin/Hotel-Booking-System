import mongoose from 'mongoose';
let contactschema=new mongoose.Schema({
    name:{
        type:String,
        required:true,
    },
    email:{
        type:String,
        required:true,
    },
    message:{
        type:String,
        required:true,
    }
})
const contactmodel=mongoose.model('contacts',contactschema);
export default contactmodel;