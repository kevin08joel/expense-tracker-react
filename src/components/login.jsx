import './login.css'
import { useState } from 'react'
import { useNavigate } from 'react-router'


function Login(){

    const navigate = useNavigate()
    const [username, setusername] = useState("")
    const [password, setpassword] = useState("")

    return(
        <>
        <div className="login">

            <div className="username">
            <p>USERNAME :</p>
            <input type="text" placeholder="Enter your username" value={username} onChange={(e)=>{
                setusername(e.target.value)
            }} />
            </div>

            <div classname="password">
            <p>PASSWORD :</p>
            <input type="password" placeholder="Enter your password" value={password} onChange={(e)=>{
                setpassword(e.target.value)
            }} />
            </div>
            <button>LOGIN</button>
            <button onClick={()=>{navigate('./register')}}>CREATE NEW ACCOUNT</button>
        </div>
        </>
    )
}
export default Login