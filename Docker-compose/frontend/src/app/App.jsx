import React from 'react'
import './App.css'
import { useEffect } from 'react'
import axios from 'axios'
import { useState } from 'react'

const App = () => {

  const [users, setUsers] = useState([])

  useEffect(()=>{
    axios.get('/api/users')
    .then(res=>{
      setUsers(res.data)
    })
  },[])

  return (
    <div className="app">
      <h1>Users</h1>
      <ul>
        {users.map((user) => (
          <li key={user.id}>{user.name}</li>
        ))}
      </ul>
    </div>
  );
}

export default App
