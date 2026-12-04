const express = require('express');
    const morgan=require('morgan')
    const cors=require('cors')
    const connection=require('./config/db')
    const limiter=require('./middleware/ratelimit')
    require('dotenv').config();
    const globalerrors=require('./middleware/globalcatche')
    const app = express()
    const helmet=require('helmet')
    const port=process.env.port || 3000
    let productrouter=require('./routes/productroute')
    let userrouter=require('./routes/userroutes');
    
    //MIDDLEWARE
    app.use(express.json())
    app.use(morgan('combined'))
    app.use(cors())
    app.use(limiter)
    app.use(helmet())
    app.use('/',productrouter)
    app.use('/api',userrouter)
    app.use(globalerrors)

    app.get('/health',(req,res)=>{
        res.json({msg:"server is active🟢"})
    })

    app.listen(port,()=>{
        console.log(`server is running on ${port}`) 
        connection();
    })