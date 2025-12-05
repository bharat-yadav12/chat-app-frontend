import { useEffect, useState } from "react"
import { axiosInstanceclient } from "../config/api.js";

export const Crude = () => {
  const [users,setUsers] = useState();
  const fetchData = async (url) => {
    try {
        const res = await axiosInstanceclient.fetch(url);
        console.log("resonse is ",res.data.data);
        setUsers(res.data.data);
    } catch (error) {
        console.log('there is an errro while fetcing the data',error);
    }
  }
  useEffect( () => {
    fetchData("/api/v1/users/current-user");
  },[]);
    return (
        <div>
          {/* <button onClick={fetchData}>fetch data</button> */}
           <button onClick={() => fetchData("/api/v1/users/current-user")}>Fetch data</button>
          <button>post data</button>
          <button>put data</button>
          <button>patch data</button>
          <button>delete data</button>
          <div>
            <h1>fetching data comes here</h1>
              {users?.email}
             
          </div>
        </div>
    )
}