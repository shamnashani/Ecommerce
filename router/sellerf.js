const ex=require('express')
const router=ex.Router()
const user=require('../model/user')
const seller=require('../model/seller')
const product=require('../model/product')
const multer=require('multer')
const order = require('../model/order')
const storage=multer.diskStorage({
    destination:(req,file,cb)=>{
        cb(null,'media')
    },
    filename:(req,file,cb)=>{
        cb(null, Date.now()+".jpg")
    }
})

const upload=multer({storage:storage})

//add seller get

router.get('/seller',(req,res)=>{
    res.render('addseller')
})

//add seller post

router.post('/addseller',upload.single('Photo'),async(req,res)=>{
    const name=req.body.name
    const age=req.body.age
    const email=req.body.email
    const password=req.body.pass
    const photo=req.file.filename

    const item={
        name:name,
        age:age,
        email:email,
        password:password,
        photo:photo
    }

    const clr=await seller(item)
    clr.save()
    res.json({status:"addseller"})

})

//home get

router.get('/homeclr',(req,res)=>{
    res.render('sellerHome')
})

//view seller profile

router.get('/vsellerprofile',async(req,res)=>{
    if(req.query.cid){
        const data=await seller.findOne({_id:req.query.cid})
        res.json(data)
    }
})

//product get

router.get('/addproduct',(req,res)=>{
    res.render('addProduct')
})

router.post('/productpost',upload.single('photo'),async(req,res)=>{
    const name=req.body.name
    const price=req.body.price
    const category=req.body.category
    const description=req.body.description
    const photo=req.file.filename
    

    const items={
        name:name,
        price:price,
        category:category,
        description:description,
        photo:photo,
        seller_id:req.session.cid
    }

    const pro=await product(items)
    pro.save()
    res.json({status:"addProduct"})

})

//view product

router.get('/viewp',async(req,res)=>{
    const data=await product.find({seller_id:req.session.cid}).populate('seller_id')
    res.json(data)
})

//vie order

router.get('/viewOrder',async(req,res)=>{
    const data=await product.find({seller_id:req.session.cid})
    const proid=data.map(product=>product._id) 
    console.log(proid);
    const data2=await order.find({product_id:{$in :proid}}).populate('product_id').populate('user_id')
    res.render('vieworderseller',{data:data2})
})






module.exports = router;