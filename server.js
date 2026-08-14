import express from "express";
import dbConnect from "./config/db.js";
import { paperModel } from "./model/model.js";

const app=express();
app.use(express.json())
dbConnect();
const PORT=9000;
app.post('/paper',async(req,res)=>{
    const {subject,year,semester,branch,examYear}=req.body;
    const data=new paperModel({
        subject,year,semester,branch,examYear
    })
    const result=await data.save();
    res.send(result);

})
//Filter by Query
app.get("/paper",async(req,res)=>{
    console.log(req.query)
    const result=await paperModel.find(req.query);
    res.send(result);
})

//filter by body keywords

// app.get("/paper",async(req,res)=>{  
//         const query=req.body.keyword;
//         const result = await paperModel.find({
//             $or:[{subject:{"$regex":query}},{year:{"$regex":query}},{semester:{"$regex":query}},{branch:{"$regex":query}},{examYear:{"$regex":query}}]
//         })
//         res.send(result);
   
// })

app.listen(PORT,()=>{
    console.log(`server is running at ${PORT}`);
    
})