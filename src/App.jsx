import Navbar from './components/navigation'
import Dashboard from './components/dashboard'
import History from './components/history'
import Analysis from './components/analysis'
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
                <Navbar />

                <Routes>
                    <Route path="/" element={
                        <div className="dashboard">
                            <Dashboard type="EXPENSES" addtransaction={addtransaction} />
                            <Dashboard type="INCOME" addtransaction={addtransaction} />
                        </div>
                    } />

                    <Route path="/history" element={<History hist={hist} />} />

                    <Route path="/analysis" element={<Analysis hist={hist}/>} />
                </Routes>
            </div>
        </>
    )
}

export default App