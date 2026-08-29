const router=require('express').Router();const Product=require('../models/Product');
router.get('/',async(req,res)=>{try{const {search,category}=req.query;const q={};if(search)q.$or=[{name:{$regex:search,$options:'i'}},{description:{$regex:search,$options:'i'}}];if(category&&category!=='All')q.category=category;res.json(await Product.find(q).sort({createdAt:-1}))}catch(e){res.status(500).json({message:'Could not load products'})}});
router.get('/:id',async(req,res)=>{try{const p=await Product.findById(req.params.id);if(!p)return res.status(404).json({message:'Product not found'});res.json(p)}catch(e){res.status(400).json({message:'Invalid product id'})}});
module.exports=router;
