import { useState } from 'react'
import {useEffect} from 'react';
import axios from 'axios';
import './App.css'
function App() {
  const [sname, setname] = useState("");
  const [person, setperson] = useState([]);
  const api = import.meta.env.VITE_API_URL || "http://localhost:5001";
  useEffect(()=>{
    getdetails();
  },[]);
  const handlesub = async () => {
    if (!sname.trim()){
      alert("enter a valid name");
      return;
    }
    try{
    await axios.post(`${api}/add`, { sname });
    alert("data added");
    setname("");
    getdetails();
    }
    catch(err){
      console.error(err);
      alert("failed to add data");
    }
  }
  const getdetails = async () => {
    try{
    const res = await axios.get(`${api}/sample`);
    setperson(res.data);
    }
    catch(err){
      console.error(err);
      alert("failed to fetch data");
    }
  }
  const editname = async (id) => {
    try{
    const newname = prompt("enter new name");
    if (!newname) return;
    await axios.put(`${api}/update/${id}`, { sname: newname });
    alert("updated successfully");
    getdetails();
    }
    catch(err){
      console.error(err);
      alert("failed to update data");
    }
  }
  const deletename = async(id)=>{
    const deleteconfirm = window.confirm("are you sure to delete")
    if (!deleteconfirm) return;
    try{
    await axios.delete(`${api}/delete/${id}`);
    alert("deleted successfully");
    getdetails();
    }
    catch(err){
      console.error(err);
      alert("failed to delete");
    }
  }
  return (
    <div style={{ padding: '50px' }}>
      <input type="text" placeholder="enter your name" value={sname} onChange={(e) => setname(e.target.value)} />
      <button onClick={handlesub}>Submit</button>
      <button onClick={getdetails}>Get Details</button>
      <ol>
        {person.map((obj) => (
          <li key={obj.id}>{obj.sname}<button onClick={() => editname(obj.id)}>edit </button><button onClick={() => deletename(obj.id)}>delete</button></li>
        ))}
      </ol>
    </div>
  );
}
export default App;