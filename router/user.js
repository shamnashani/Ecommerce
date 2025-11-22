const ex = require('express')
const router = ex.Router()
const seller = require('../model/seller')
const user = require('../model/user')
const product = require('../model/product')
const complaint = require('../model/complaint')
const order = require('../model/order')
const cart = require('../model/cart')
const multer = require('multer')
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'media')
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + ".jpg")
    }
})

const upload = multer({ storage: storage })

// //login get

// router.get('/',(req,res)=>{
//     res.render('mainLogin')
// })

//login post for user and seller

router.post('/lpost', async (req, res) => {
    const name = req.body.email
    const pass = req.body.pass

    const a_name = "admin@gmail.com";
    const a_pass = 123;

    if (a_name == name && a_pass == pass) {
        req.session.aid = a_name
        req.session.pid = a_pass

        res.json({ status: "Admin" })
    }


    const data = await user.findOne({ email: name, password: pass })
    const data2 = await seller.findOne({ email: name, password: pass })
    console.log("Seller found:", data2);
    if (data) {
        req.session.lid = data._id
        res.json({ status: "user", lid: data._id })
    }
    else if (data2) {
        req.session.cid = data2._id
        res.json({ status: "seller", cid: data2._id })
    }
    else
        res.json({ status: "error" })
})




//add user get

// router.get('/user',(req,res)=>{
//     res.render('addUser')
// })

//add user post

router.post('/add', async (req, res) => {
    const name = req.body.name
    const age = req.body.age
    const email = req.body.email
    const password = req.body.pass

    const item = {
        name: name,
        age: age,
        email: email,
        password: password
    }

    const usr = await user(item)
    usr.save()
    res.json({ status: "adduser" })

})

//home get

// router.get('/homeusr',(req,res)=>{
//     res.render('userHome')
// })

//view usr profile

router.get('/vuserprofile', async (req, res) => {
    if (req.query.lid) {
        const data = await user.findOne({ _id: req.query.lid })
        res.json(data)
    }
})


//usr view product

router.get('/uprodectview', async (req, res) => {
    const data = await product.find().populate('seller_id', 'name');
    res.json(data);
});

//send complaint user

router.get('/usrcom', (req, res) => {
    res.render('sendcomplaintUser')
})

//complaint post

router.post('/usrcompost', async (req, res) => {
    const date = req.body.dob
    const com = req.body.com
    const lid = req.body.lid

    const items = {
        date: new Date().toLocaleDateString('en-GB'),
        compliant: com,
        user_id: lid,
        reply: "pending"
    };


    const comp = await complaint(items)
    comp.save()
    res.json({ status: "Send" })
})

//admin view

router.get('/admin', async (req, res) => {
    const data = await complaint.find().populate('user_id')
    res.json(data)
})

//admin rply get

router.get('/rply/:id', async (req, res) => {
    const id = req.params.id
    const data = await complaint.findOne({ _id: id })
    res.render('reply', { data: data })
})

//rply post

router.post('/rplypost', async (req, res) => {
    const id = req.body.id
    const rply = req.body.rply
    const item = {
        reply: rply
    }
    await complaint.updateOne({ _id: id }, { $set: item })
    res.redirect('/admin')
})

//user view

router.get('/usrview', async (req, res) => {
    const data = await complaint.find({ user_id: req.session.lid })
    res.json(data)
})

//quantity get

router.get('/quatity/:id', async (req, res) => {
    const id = req.params.id
    const data = await product.findOne({ _id: id })
    res.render('quantity', { data })
})

//quantity post

router.post('/quantitypost', async (req, res) => {
    const id = req.body.id
    const pro = await product.findOne({ _id: id })
    const quan = Number(req.body.quan)
    const totalp = Number(pro.price) * quan
    const item = {
        user_id: req.session.lid,
        product_id: id,
        totalprice: totalp,
        quantity: quan

    }
    const qua = await order(item)
    qua.save()
    res.json({ status: 'orderView' })
})

//order view

router.get('/orderView', async (req, res) => {
    const data = await order.find({ user_id: req.session.lid }).populate('user_id').populate('product_id')
    res.json(data)
})

//cartquantity view

router.get('/cartquantity/:id', async (req, res) => {
    const id = req.params.id
    const data = await product.findOne({ _id: id })
    res.render('cartquantity', { data: data })
})

//cartquantitypost
router.post('/cartquantitypost', async (req, res) => {
    const id = req.body.id
    const quan = parseInt(req.body.qua)
    const pro = await product.findOne({ _id: id })
    const item = {
        user: req.session.lid,
        product: id,
        quantity: quan,
        price: pro.price
    }

    const qua = await cart(item)
    qua.save()
    res.redirect('/cartview')

})

//cartView
router.get('/cartview', async (req, res) => {
    const data = await cart.find({ user: req.session.lid }).populate('user').populate('product')
    let total = 0
    for (let i = 0; i < data.length; i++) {
        total += data[i].quantity * data[i].product.price;
    }
    res.render('cartView', { data: data, total: total })

})

//order view from cart

router.get('/orderfromcart', async (req, res) => {
    const data = await cart.find({ user: req.session.lid }).populate('user').populate('product')

    res.render('orderViewfromCart', { data: data })

})


module.exports = router;