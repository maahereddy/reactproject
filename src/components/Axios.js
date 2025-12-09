import axios from "axios";
import{ useEffect ,useState} from 'react'

function Axios() {
    const [users,setusers]=useState([]);
    useEffect(()=>{
        axios
            .get("https://jsonplaceholder.typicode.com/users")
            .then((res)=> setusers(res.data))
            .catch((err)=> console.log(err));
    },[]);
  return (
    <div>
      <h2>Users List</h2>
      {users.map((u)=>(
        <p key={u.id}>{u.name}</p>
      )
    )}
    </div>
  )
}

export default Axios
