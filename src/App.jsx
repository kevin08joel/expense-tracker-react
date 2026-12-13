import Navbar from './components/navigation'
import Dashboard from './components/dashboard'
import History from './components/history'
import Analysis from './components/analysis'
import Login from './components/login'
import Register from './components/register'
import { Route, Routes } from 'react-router'
import { useEffect, useState } from 'react'
import './App.css'

function App() {

    const [hist, update_hist] = useState([])

     useEffect(() => {
        const respone = fetch('https://localhost:5000/histry/fetch',{
            method : 'GET',
            header : { 'Content-Type': 'application/json' },
            body : JSON.stringify({
                token : localStorage.getItem("token")
            })
        })
        let save = JSON.stringify(hist)
        localStorage.setItem("transaction", save)
    }, [hist])

    async function addtransaction(newtransaction) {
        const response = await fetch('http://localhost:5000/history/save',{
            method : 'POST',
            header : { 'Content-Type': 'application/json' },
            body : JSON.stringify({
                transaction : newtransaction,
                token : localStorage.getItem("token")
            })
        })
        const data = await response.json()
        if(!response.ok) alert(data.message)
        update_hist([...hist, newtransaction])
    }

    return (
        <>
            <h1 id="heading">SPEND-WISE</h1>
            <div className="app">
                <Routes>
                    <Route path="/register" element={<div className="auth-page"><Register /></div>}/>
                    <Route path="/" element={<div className="auth-page"><Login /></div>}/>
                    <Route path="/dashboard" element={
                        <div className="workspace">
                            <Navbar />
                            <div className="dashboard">
                                <Dashboard type="EXPENSES" addtransaction={addtransaction} />
                                <Dashboard type="INCOME" addtransaction={addtransaction} />
                            </div>
                        </div>
                    } />

                    <Route path="/history" element={
                        <div className="workspace">
                            <Navbar />
                            <History hist={hist} />
                        </div>
                    }/>

                    <Route path="/analysis" element={
                        <div className="workspace">
                            <Navbar />
                            <Analysis hist={hist}/>
                        </div>
                    } />
                </Routes>
            </div>
        </>
    )
}

export default App