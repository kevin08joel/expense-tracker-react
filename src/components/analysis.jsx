import './analysis.css'

function Analysis(props){
    let arr=props.hist
    let sum_inc=0
    let sum_exp=0
    
    for(let i=0;i<arr.length;i++){
        let item=arr[i]

        if(item.type=="EXPENSES") sum_exp = sum_exp+ Number(item.amount)
        else sum_inc = sum_inc+ Number(item.amount)
    }
    return(
        <>
        <div className="analysis-page">
        <h1>ANALYSIS</h1>
        <h1>NET-PROFIT : {sum_inc-sum_exp}</h1>
        </div>
        </>
    )
}

export default Analysis