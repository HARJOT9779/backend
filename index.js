const express = require("express");
require('dotenv').config();
const app = express();
const port = 8000;

app.get('/',(req,res)=>{
    res.send("Hello world")
})

app.get('/twitter',(req,res)=>{
    res.send("twitter")
})

app.get('/login',(req,res)=>{
    res.send('<h1> please login </h1>');
})


app.listen(process.env.PORT,()=>{
    console.log(
        `app running on port ${process.env.PORT}`
    );
})