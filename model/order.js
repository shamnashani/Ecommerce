const mongo=require('mongoose')
const orderschema=new mongo.Schema({
    user_id:{type:mongo.Schema.Types.ObjectId,ref:'user'},
    product_id:{type:mongo.Schema.Types.ObjectId,ref:'product'},
    totalprice:String,
    quantity:String
})

const order=mongo.model('order',orderschema)
module.exports=order
