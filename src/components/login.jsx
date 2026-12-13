
import './login.css'
import { useState } from 'react'
import { useNavigate } from 'react-router'

function Login(props) {

    const navigate = useNavigate()
    const [username, setusername] = useState("")
    const [password, setpassword] = useState("")

    async function login_backend() {

        if (username === "" || password === "") {
            alert("Please fill all the fields")
            return
        }
            const response = await fetch('http://localhost:5000/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    username: username,
                    password: password
                })
            })

            const data = await response.json()
            if(response.ok){
                localStorage.setItem("token",data.token)
                props.status(true)
                navigate('/dashboard')
            }
            else{
                alert(data.message)
            }
            console.log(data)
    }

    return (
        <>
            <div className="login">

                <div className="username">
                    <p>USERNAME :</p>
                    <input
                        type="text"
                        placeholder="Enter your username"
                        value={username}
                        onChange={(e) => {
                            setusername(e.target.value)
                        }}
                    />
                </div>

                <div className="password">
                    <p>PASSWORD :</p>
                    <input
                        type="password"
                        placeholder="Enter your password"
                        value={password}
                        onChange={(e) => {
                            setpassword(e.target.value)
                        }}
                    />
                </div>

                <button onClick={login_backend}>LOGIN</button>

                <button onClick={() => { navigate('/register') }}>
                    CREATE NEW ACCOUNT
                </button>

            </div>
        </>
    )
}

export default Login
