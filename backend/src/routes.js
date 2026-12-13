import express from 'express'
import {register,login} from './auth.js'
import middle from './middleware.js'
import pool from './database/db.js'


const router = express.Router()
const auth_router = express.Router()

auth_router.post('/register', register)
auth_router.post('/login', login)

router.post('/save', middle , async (req, res) => {
    try{
    const user_id = req.user.id
    const data = req.body
    
    const result = await pool.query('INSERT INTO history (user_id ,topic ,amount ,typ) VALUES($1 ,$2 ,$3 ,$4)',[user_id,data.topic,data.amount,data.type])

    res.status(201)
    }
    catch(error) {res.status(500).json({message : "error"})}
})

router.get('/fetch', middle ,(req, res) => {

})

export default {router, auth_router }
export { router, auth_router }