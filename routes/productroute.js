
const express = require('express')
const auth = require('../middleware/authentication')
const accessroles=require('../middleware/authorization')
const {createproduct,
    bulkproduct,
    fetchallproduct,
    fetchproduct,
    updateproduct,
deleteproduct}=require('../controllers/productcontroller')
const router=express.Router()
router.post('/products',auth,accessroles("seller","admin"),createproduct)
router.post('/bulkproduct',auth,accessroles("seller","admin"),bulkproduct)

router.get('/products',auth,fetchallproduct)
router.get('/product',auth,fetchproduct)
router.put('/product/:id',auth,accessroles("seller","admin"),updateproduct)
router.delete('/product/:id',auth,accessroles("seller","admin"),deleteproduct)
module.exports=router