import React ,{memo,useState} from 'react';
const childFunction=memo(child);
function counter(){
    const [count,setCount]=useState(0);
    return(
        <div>
            <p>{count}</p>
            <button onClick={()=>setCount(count+1)}>+</button>
        </div>
    )
}