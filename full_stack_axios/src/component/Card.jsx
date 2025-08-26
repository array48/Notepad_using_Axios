import React from 'react'

const Card = ({curel}) => {
  return (
    <>
    
    <div className='main-card'>
            <div className='serial'>{curel.id}</div>
            <div className='title'>title: {curel.title}</div>
            <div className='content'>content: {curel.body} </div>
            <div className='button-class'>
              <button className='btn1'> edit</button>
              <button className='btn2'>delete</button>
            </div>
    </div>
      
    </>
  )
}

export default Card
