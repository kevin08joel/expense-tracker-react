import './register.css'
import { useState } from 'react'
import { useNavigate } from 'react-router'


function Register(){

    const navigate = useNavigate()
    const [username, setusername] = useState("")
    const [password, setpassword] = useState("")
    
     async function reg_backend(){
        if(username=="" || password==""){
            alert("Please fill all the fields")
            return
        }
        console.log("clicked")
        const response= await fetch('http://localhost:5000/auth/register',{
            method : 'POST',
            headers : { 'Content-Type' : 'application/json'},
            body : JSON.stringify({
                username : username,
                password : password
            })
        })
        const data = await response.json()
        console.log(data)
    }

    return(
        <>
        <div className="Register">

            <div className="username">
            <p>USERNAME :</p>
            <input type="text" placeholder="Enter your username" value={username} onChange={(e)=>{
                setusername(e.target.value)
            }} />
            </div>

            <div className="password">
            <p>PASSWORD :</p>
            <input type="password" placeholder="Enter your password" value={password} onChange={(e)=>{
                setpassword(e.target.value)
            }} />
            </div>
            <button onClick={reg_backend}>REGISTER</button>
        </div>
        </>
    )
}

export default Register