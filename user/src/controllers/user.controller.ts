import { Request, Response } from "express";
import TryCatch from "../middleware/tryCat.js";
import User_Schme from "../models/User.model.js";
import jwt from 'jsonwebtoken'



// export const loginUser=TryCatch(async(req,res)=>{
//     console.log('User Create API HIT/....');

//     const {email,image,name}=req.body;
//     let user=await User_Schme.findOne({email});
//     if(!user){
//         user= await User_Schme.create({
//             name,email,image
//         });
//     };

//     const token= jwt.sign({user},process.env.JSON_SECRET as string,{expiresIn:"1d"});
//     console.log('User Created !');
    
//     res.status(201).json({
//         success:true,
//         message:`User created Successfully`,
//         data:{
//             ...user,
//             token
//         }
//     })
// }) 

export const loginUser=async(req:Request,res:Response)=>{
    try {
        console.log('User Create API HIT/....');

    const {email,image,name}=req.body;
    let user=await User_Schme.findOne({email});
    if(!user){
        user= await User_Schme.create({
            name,email,image
        });
    };

    const token= jwt.sign({user},process.env.JSON_SECRET as string,{expiresIn:"1d"});
    console.log('User Created !');
    
    res.status(201).json({
        success:true,
        message:`User created Successfully`,
        data:{
            ...user,
            token
        }
    })

    } catch (error:any) {
            res.status(500).json({
                message:error.message
            })
        }

}