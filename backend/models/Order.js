const mongoose=require('mongoose');
const itemSchema=new mongoose.Schema({product:{type:mongoose.Schema.Types.ObjectId,ref:'Product'},name:String,price:Number,quantity:Number,image:String},{_id:false});
const orderSchema=new mongoose.Schema({user:{type:mongoose.Schema.Types.ObjectId,ref:'User',required:true},items:[itemSchema],total:{type:Number,required:true},shippingAddress:{type:String,required:true},paymentMethod:{type:String,default:'Cash on Delivery'},status:{type:String,enum:['Placed','Cancelled','Delivered'],default:'Placed'}},{timestamps:true});
module.exports=mongoose.model('Order',orderSchema);
