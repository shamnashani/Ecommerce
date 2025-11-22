const mongo=require('mongoose')
const cartschema=new mongo.Schema({
    user:{type:mongo.Schema.Types.ObjectId,ref:'user'},
    product:{type:mongo.Schema.Types.ObjectId,ref:'product'},
    quantity:String,
    price:String
})
const cart=mongo.model('cart',cartschema)
module.exports=cart