import { useState } from 'react'
import './App.css'
import Header from './component/Header'
import { Outlet } from 'react-router-dom'
import AdminHeader from './component/AdminHeader'

function App() {
  const [count, setCount] = useState(0)

  return (<div style-={{float: 'left'}}><div>


  <Outlet></Outlet>
  </div>
  </div>)
}

export default App
