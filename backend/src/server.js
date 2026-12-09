import express from 'express'
import router from './routes.js'
const PORT=5000

const app=express()

app.use(express.json())
app.use('/history',router)

app.listen(PORT,()=>{
    console.log("server has started at port :",PORT)
})