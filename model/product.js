const mongo=require('mongoose')
const productschema=new mongo.Schema({
    name:String,
    price:String,
    category:String,
    description:String,
    photo:String,
    seller_id:{type:mongo.Schema.Types.ObjectId,ref:'celler'}
})

const product= mongo.model('product',productschema)
module.exports=product