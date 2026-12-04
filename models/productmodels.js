const mongoose =require('mongoose')
let productschema=new mongoose.Schema({
  title:{type:String,required:true},
  price:{type:Number,require:true},
  image:{type:String,required:true},

},{timestamps:true})
let product=mongoose.model('product',productschema)
module.exports=product