import bcrypt from 'bcryptjs'
import { JsonWebTokenError } from 'jsonwebtoken'
import userModel from '../models/userModel'

export const register= async (req, res)=>{
    const {name, email, password}= req.body

    if(name || !email ||!password){
        return res.json({success: false, message:'Missing Details'})
    }

    try{

      const existingUser =await userModel.findOne({email})
      if(existingUser){
        return res.json({success:false, message: "User already exists"});
      }

        const hashedPassword =await bcrypt.hash(password, 10);

        const user =new userModel({name, email, pssword:hashedPassword});
        await user.save();

        const token =Jwt.Sign({id: user._id}, process.env.Jwt_SECRET,{expiresIN: '7d'});

        res.cookie('token', token, {
            httpOnly:true,
            secure: process.env.NODE_ENV === 'production',
            sameSite:process.env.NODE_ENV === 'production' ? 
            'none' : 'strict',
            maxAge: 7 * 24 * 60 * 60 * 1000
        })

    }catch(erroe){
       res.json({success: false, message: error.message})
    }
}



export const login = async (req, res  =>{
    const {email, password } = req.body;

    if(!email || !password){
        return res.json({success:false, message: 'email and password are required'})
    }

    try{
         
        const user = await userModel.findOne({email});

        if(!user){
            /////////////////////////////53:08
        }
    }catch(error){
        return res.json({success: false, message: error.message});
    }
})

