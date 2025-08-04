import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Hello from './hello/Hello'
import Employee from './employee/Employee'
import Parent from './calcParent/Parent'
import Userform from './userForm/Userform'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div>
      <Hello></Hello><hr/>
       <Employee></Employee><hr/>
       <Parent></Parent><hr/>
       <Userform></Userform>
    </div>
    
  )
}

export default App
