import React, { useEffect } from 'react'
import { Deletedata, Getdata } from '../Api/POSTApi';
import Card from './Card';

const Posts = ({data, setData,setUpdatedata}) => {
  
    

  const Gett= async ()=>{
    try {
      const res = await Getdata();
       console.log(res);
      setData(res.data)
      return res
      
    } catch (error) {
      console.log(error);
      
    }

  }

  useEffect(()=>{
    Gett();

  },[])

  async function handledelete (id){
    const res = await Deletedata(id);
    try{
    if(res.status ===200){
        const newdata = data.filter((curel)=>{
            return (curel.id !== id)
        })
        setData(newdata)

    }
}catch(error){
    console.log(error);
}
       console.log(res);
    //   setData(res.data)
    //   return res

  }
  const Handleupdate=(curel)=> setUpdatedata(curel);
  
  return (
    <>
    <section className='main-section'>
    {
      data.map((curel,index)=>{
        return(
        <li key={curel.id}>
            <div className='main-card'>
            <div className='serial'>{index+1}</div>
            <div className='title'>title: {curel.title}</div>
            <div className='content'>content: {curel.body} </div>
            <div className='button-class'>
              <button className='btn1' onClick={()=>{Handleupdate(curel)}}> edit</button>
              <button className='btn2' onClick={()=>handledelete(curel.id)}>delete</button>
            </div>
    </div>
      
        </li>
        )
      })
    
    }
    </section>
      
    </>
  )
}

export default Posts
