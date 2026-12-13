import bcrypt from 'bcrypt'
import pool from './database/db.js'
import jwt from 'jsonwebtoken'

async function register(req, res) {
    try{
    const username = req.body.username
    const password = req.body.password

    const hash = await bcrypt.hash(password,7)

    const result = await pool.query('INSERT INTO users (username,password) VALUES ($1, $2) RETURNING id,username',[username,hash])
    res.status(201).json({
        message : "registration successfull"
    })
    }
    catch(error){
         if (error.code === '23505') {
        return res.status(409).json({
            message: "Username already exists"
        })
    }

    console.log(error)
    res.status(500).json({
        message: "Server error"
    })
    }   
}


async function login(req, res) {
    try {
        const username = req.body.username
        const password = req.body.password

        const result = await pool.query(
            'SELECT password,id FROM users WHERE username = $1',
            [username]
        )

        if (result.rowCount === 0) {
            return res.status(404).json({
                message: "Account not found"
            })
        }

        const ismatch = await bcrypt.compare(password,result.rows[0].password)

        if (ismatch) {
            const token = jwt.sign({ id: result.rows[0].id}, process.env.jwt_secret , { expiresIn : '1hr'})
            return res.status(200).json({
                token : token,
                message: "Login successful"
            })
        }
        else {
            return res.status(401).json({
                message: "Wrong password"
            })
        }
    }
    catch(error) {
        console.log(error)
        return res.status(500).json({
            message: "Server error"
        })
    }
}


export {register , login}
