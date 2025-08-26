
import { useState } from 'react'
import { Getdata } from './Api/POSTApi'
import './App.css'
import Card from './component/Card'
import Navbar from './component/Navbar'
import Posts from './component/Posts'

const App = () => {
  const [data, setData]=useState([]);
  const[updatedata, setUpdatedata]=useState({});
  
  return (
    <>
    <Navbar data={data} setData={setData} updatedata={updatedata} setUpdatedata={setUpdatedata}/>
    <Posts data={data} setData={setData}  updatedata={updatedata} setUpdatedata={setUpdatedata}/>
    </>
  )
}

export default App
