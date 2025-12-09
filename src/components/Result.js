import React, {useState,useMemo} from 'react'
function Result(){
    const [count,setCount]=useState(2);
    const [count1,setCount1]=useState(3);
    const result=useMemo(()=>(
        count*count1
    ),[count,count1]);
    return(
        <div>
            <p>{count}</p>
            <button onClick={()=>setCount(count+1)}>+</button>
             <p>{count1}</p>
            <button onClick={()=>setCount(count1+1)}>+</button>
            <p>product of 2 numbers is {result}</p>
        </div>
    )
    
}

export default Result;