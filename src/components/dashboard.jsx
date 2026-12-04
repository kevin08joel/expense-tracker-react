
import './dashboard.css'
import { useRef } from 'react'

function Dashboard(props) {

    const topic_ref = useRef(null)
    const amount_ref = useRef(null)

    function add() {
        const transaction = {
            date: Date.now(),
            topic: topic_ref.current.value,
            amount: amount_ref.current.value,
            type: props.type
        }

        props.addtransaction(transaction)
    }

    return (
        <div className="dash">
            <h2>{props.type}</h2>

            <input type="text" placeholder="Topic" ref={topic_ref}/>
            <input type="number" placeholder="Amount" ref={amount_ref}/>

            <button onClick={add}>ADD {props.type}</button>
        </div>
    )
}

export default Dashboard
