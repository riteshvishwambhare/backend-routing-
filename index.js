require("dotenv").config();
const express = require('express');
const app = express();

const port = 5000;

app.get('/', (req, res)=>{
    res.send('hello world');
})

app.get("/about", (req, res)=>{
    res.send("this is about page");
})

app.listen(port, () => {
    console.log(`server is runnign on ${port}`);
})

//to use env variable 
const envPort = process.env.PORT // 3000
console.log("env port :", envPort);