import mongoose from "mongoose";
const messageSchema=new mongoose.Schema({
    senderId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true,
    },
    receiverId:{
        type:mongoose.Schema.Types.ObjectId,//tells mongodb that receiver id is a reference to user model
        ref:"User",
        required:true,
    },
    text:{
        type:String,//not required.only message or only image allowed
    },
    image:{
        type:String,
    },
},
{timestamps:true});
const Message=mongoose.model("Message",messageSchema);
export default Message;