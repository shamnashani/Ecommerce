const ex=require('express')
const app=ex()
const cors=require('cors')
const session=require('express-session')
const user=require('./router/user')
const seller=require('./router/sellerf')
const db=require('./config/db')
db()
app.set('view engine','ejs')
app.use(ex.static('media'))
app.use(ex.urlencoded({
    extended:true
}))
app.use(session({
    secret:'key',
    resave:true,
    saveUninitialized:true
}))
app.use(cors())
app.use(ex.json())
app.use('/',user)
app.use('/seller',seller)

const port=4000


app.listen(port,()=>{
    console.log(`http://localhost:${port}`);
    
})