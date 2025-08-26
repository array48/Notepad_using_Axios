import React, { useEffect, useState } from 'react'
import { Adddata, UpdateeData } from '../Api/POSTApi';

const Navbar = ({data, setData,updatedata,setUpdatedata}) => {
  const[adddata, setAdddata]=useState({title:"",body:""});

  useEffect(()=>{
    updatedata && setAdddata({
      title:updatedata.title ||"",
      body: updatedata.body || "",

    });

  },[updatedata])

  let isEmpty = Object.keys(updatedata).length===0;

  function handlechange(e){
    const name = e.target.name;
    const value = e.target.value;

    setAdddata((prev)=>{
      return{ ...prev, [name]:value}
    })

  }

  async function addpostdata(){
    try {
          const res = await Adddata(adddata);
          if(res.status===201){
            setData([...data,res.data])
            setAdddata({title:"",body:""})
          }
          
        } catch (error) {
          console.log(error);
          
        }
    
  }
  async function updatepostdata(){
    const res = await UpdateeData(adddata, updatedata.id)
    setData((prev)=>{
      return prev.map((curel)=>{
        return curel.id === updatedata.id ? res.data : curel
      })
    })
    setAdddata({title:"",body:""})
    setUpdatedata({});

    

  }

  function handlesubmit(e){
    e.preventDefault();
    const action = e.nativeEvent.submitter.value;
    if(action==="Add"){
      addpostdata();

    }
  else if   (action ==="Edit"){
    updatepostdata();
  } 

  }

  

  return (
    <>
    <form onSubmit={handlesubmit}>
    <div className='Nav'>
        <div className='title-input'><input type="text" name="title" id="" placeholder='enter your title' value={adddata.title} onChange={handlechange}/></div>
        <div className='content-input'><input type="text" name="body" id="" placeholder='enter your content' value={adddata.body}  onChange={handlechange}/></div>
        <button style={{height : "35px", marginRight: "0px"}} value={isEmpty ?"Add":"Edit"} type='submit'>{isEmpty ?"Add":"Edit"}</button>
    </div>
    </form>
      
    </>
  )
}

export default Navbar
