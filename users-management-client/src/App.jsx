
import React from 'react'
import './App.css'
import Info from './Component/Info'

const dataPromise = fetch('http://localhost:3000/users')
  .then(res => res.json())

function App() {
  
  

    
    

  return (
    <>
      <div>
        <h1>User Management Client</h1>
        <div>
         <Info data={dataPromise}></Info>
        </div>

      </div>
    </>
  )
}

export default App
