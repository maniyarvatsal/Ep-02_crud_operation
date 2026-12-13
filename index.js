const express = require('express')
const app = express()
const port=3000
// app.get('/',(req,res)=>{
//     res.send("home page")
// })

// app.get("/insta",(req,res)=>{
//     res.send("insta page")
// })


app.use(express.json())

let teadata=[]
let count = 1

app.post("/teas",(req,res)=>{
    const {name,price}=req.body
    const newtea = {id : count++, name,price}
    teadata.push(newtea)
    res.status(201).send(newtea)
})
app.get("/teas",(req,res)=>{
    res.status(200).send("teadata")
})
app.get("/teas/:id",(req,res)=>{
    const tea = teadata.find( t => t.id === parseInt(req.params.id))
    if (!tea){
        return res.status(404).send("tea not found")
    }
    res.status(200).send(tea)
})
app.put("/teas/:id",(req,res)=>{
    const tea = teadata.find( t => t.id === parseInt(req.params.id))
    if (!tea){
        return res.status(404).send("tea not found")
    }
    const {name,price} = req.body
    tea.name=name
    tea,price=price
    res.status(200).send(tea)
})
app.listen(port,()=>{
    console.log("server is running!!!!");
    
})