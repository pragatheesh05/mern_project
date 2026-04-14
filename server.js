const express = require('express')
const app = express()

const {runMigrations} = require("./config/migration_runner")
app.use(express.json())
runMigrations
app.get("/health",(req,res)=>{
    res.send("im good")
})
app.listen(3000,()=>{
    console.log("server is running")
})
