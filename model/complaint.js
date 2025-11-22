const mongo=require('mongoose')
const complaintschema=new mongo.Schema({
    date:String,
    compliant:String,
    reply:String,
    user_id:{type:mongo.Schema.Types.ObjectId,ref:'user'}
})

const compliant=mongo.model('complaint',complaintschema)
module.exports=compliant