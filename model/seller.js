const mongo=require('mongoose')
const sellerschema=new mongo.Schema({
    name:String,
    age:String,
    email:String,
    password:String,
    photo:String
}) 

const seller=mongo.model('seller',sellerschema)
module.exports=seller