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
    
    const result = await pool.query('INSERT INTO history (user_id ,topic ,amount ,type) VALUES($1 ,$2 ,$3 ,$4)',[user_id,data.topic,data.amount,data.type])

    res.status(201).json({
        message : "transaction saved"})
    }
    catch(error) {
        console.log(error)
        res.status(500).json({message : "error"})
    }
})

router.post('/fetch', middle , async (req, res) => {
    try{
    const user_id = req.user.id
    const result = await pool.query('SELECT topic,amount,type FROM history WHERE user_id = $1',[user_id])
    const hist = result.rows

    res.status(201).json(hist)
    }
    catch(error){
        console.log(error)
        res.status(500).json({message : "error"})
    }

})

export default {router, auth_router }
export { router, auth_router }