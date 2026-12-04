const product=require('../models/productmodels')
let createproduct=async(req,res)=>{
    try{
        await product.create(req.body)
        res.status(200).json({msg:"product saved"})
    }catch(error){
            res.json({mesg:error.message})
        }
    }

let bulkproduct=async(req,res)=>{
    try{
        await product.insertMany(req.body)
        res.status(201).json({msg:"product saved"})
    }catch(error){
            res.json({mesg:error.message})
        }
}
//get operation
let fetchallproduct=async(req,res)=>{
    try{
        let productslimit=req.query.maxlimit
        let fetchedproduct=await product.find().limit(productslimit);
        res.status(200).json(fetchedproduct)
    }catch(error){
            res.json({mesg:error.message})
        }
}
let fetchproduct=async(req,res)=>{
    try{
        let productid=req.query.pid
        let productbyid=await product.findOne({_id:productid})
        res.json(productbyid)
    }catch(error){
            res.json({mesg:error.message})
        }
}

let deleteproduct=async(req,res)=>{
    try{
        let proid=req.params.id
        await product.findByIdAndDelete(proid)
        res.json({msg:"Product is deleted successfully"})
    }catch(error){
            res.json({mesg:error.message})
        }
 }
let updateproduct =async(req,res)=>{
    try{
        let prodid=req.params.id
        await product.findByIdAndUpdate(prodid,req.body)
        res.json({msg:"product updated"})
    }catch(error){
            res.json({mesg:error.message})
        }
 }
 module.exports={createproduct,bulkproduct,fetchallproduct,fetchproduct,updateproduct,deleteproduct}
