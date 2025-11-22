const mongo=require('mongoose')
const userschema=new mongo.Schema({
    name:String,
    age:String,
    email:String,
    password:String
})

const user=mongo.model('user',userschema)
module.exports=user