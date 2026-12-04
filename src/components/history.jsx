import './history.css'

function History(props) {
    let arr = props.hist

    return (
  <div className="history-page">
    <h1>ALL TRANSACTIONS</h1>
    <ol>
    <div className="history-container">
      {arr.map((item) => (
        <li>
        <div className="trans" key={item.id}>
          <h2>{item.topic}</h2>
          <p>{item.amount}$</p>
          <p>{item.type}</p>
        </div>
        </li>
      ))}
    </div>
    </ol>
  </div>
)
}

export default History