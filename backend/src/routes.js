import express from 'express'
import register from './auth.js'
import login from './auth.js'

const router = express.Router()
const auth_router = express.Router()

auth_router.post('/register', register)
auth_router.post('/login', login)

router.get('/fetch', (req, res) => {

})

router.post('/save', (req, res) => {

})

export default {router, auth_router }
export { router, auth_router }