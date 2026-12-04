let Users=require('../models/usermodel')
const bcrypt=require('bcrypt')
const jwt=require('jsonwebtoken')
const sendemail=require('../utils/gmail')
let signup=async(req,res)=>{
        const {username,password,email,role}=req.body
        //check1-verify whether user is providing all details or not
        if(!username || !password ||!email ||!role){
            return res.json({msg:"Missing fields"})
        }
        //check2-check whether user already exists
        let userfound=await Users.findOne({username})
        if(userfound){
            return res.json({msg:"user already exists"})
        }
        //t-hash passwords before storing
        let hashedpassword=await bcrypt.hash(password,10)
        await Users.create({username,password:hashedpassword,email,role})
        res.json({msg:"Registration Successful"})
        sendemail(email,username);
    }
let signin=async(req,res)=>
{
        const {email,password}=req.body
        //check1
        if(!email || !password){
            return res.json({msg:"Email and password required"})
        }
        //check2-check email correct or not
        let userfound=await Users.findOne({email})
        if(!userfound){
            return res.json({msg:"Invalid email or password"})
        }
        //check3-check password is correct or not
        let ispassword=await bcrypt.compare(password,userfound.password);
        if(!ispassword){
            return res.json({msg:"Invalid email or password"})
        }
        //jwt provide a methid called sign to implement token
         let token=await jwt.sign({useremail:email,role:userfound.role,aud:'sece backend'},
            process.env.JWTSECRET,
            {expiresIn:'10d'}
        )
        res.json({msg:"Login successful",
            token
        })  
        
}
module.exports={signup,signin}