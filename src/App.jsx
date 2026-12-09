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

    const [hist, update_hist] = useState(() => {
        let saved = localStorage.getItem("transaction")
        return saved ? JSON.parse(saved) : []
    })

    useEffect(() => {
        let save = JSON.stringify(hist)
        localStorage.setItem("transaction", save)
    }, [hist])

    function addtransaction(newtransaction) {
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