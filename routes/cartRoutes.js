const express = require("express");

const router = express.Router();

const Cart = require("../models/Cart");

const auth = require("../middleware/authMiddleware");

router.post("/",auth,async(req,res)=>{

try{

const cartItem = new Cart(req.body);

await cartItem.save();

res.json(cartItem);

}catch(err){

res.status(500).json({message:err.message});

}

});

router.put("/:id",auth,async(req,res)=>{

try{

const cartItem = await Cart.findByIdAndUpdate(

req.params.id,

req.body,

{new:true}

);

res.json(cartItem);

}catch(err){

res.status(500).json({message:err.message});

}

});

router.delete("/:id",auth,async(req,res)=>{

try{

await Cart.findByIdAndDelete(req.params.id);

res.json({message:"Item removed"});

}catch(err){

res.status(500).json({message:err.message});

}

});

module.exports = router;