import express from 'express'
import {router,auth_router} from './routes.js'
import cors from 'cors'
import pool from './database/db.js'

const PORT=5000

const app=express()

app.use(cors())
app.use(express.json())
app.use('/history',router)
app.use('/auth' ,auth_router)

app.listen(PORT,()=>{
    console.log("server has started at port ",PORT)
})