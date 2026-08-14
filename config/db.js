import mongoose from 'mongoose';
const dbConnect=async()=>{

    const con=await mongoose.connect('mongodb://localhost:27017/students');
    if(con){
        console.log("db Connected");
    }
}

export default dbConnect;