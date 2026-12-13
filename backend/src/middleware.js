import jwt from 'jsonwebtoken'
import dotenv from 'dotenv'
dotenv.config()

async function middle(req, res, next){
        const token = req.body.token
        if(!token){
            return res.status(401).json({
                message : "session expired"
            })
        }
        try{
        const decode = jwt.verify(token, process.env.jwt_secret)
        req.user = decode
        next()
        }
        catch(error){
            return res.status(404).json({
                message : "session expired"
            })
        }
}








export default middle