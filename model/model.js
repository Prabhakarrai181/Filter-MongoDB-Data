import mongoose from 'mongoose';

const paperSchema=new mongoose.Schema({
     subject:{
        type:String,
        require:true
     },
     year:{
        type:String,
        require:true
     },
     semester:{
        type:String,
        require:true
     },
     branch:{
        type:String,
        require:true
     },
     examYear:{
        type:String,
        require:true
     },
})
export const paperModel=mongoose.model("papers",paperSchema);
