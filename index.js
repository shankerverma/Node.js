require('dotenv').config()
const express = require('express')
const app = express()
const port = 3000

app.get('/', (req, res) => {
    res.send('Jai Shree Ram!')
})
app.get('/about',(req,res)=>{
    res.send('This is me')
})
app.get('/login',(req,res)=>{
    res.send('<h1>Login page</h1>')
})
app.listen(process.env.PORT, () => {
    console.log(`Example app listening on port ${port}`)
})
