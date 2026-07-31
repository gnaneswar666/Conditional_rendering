import {React,useState} from 'react'
import "./App.css"
const App = () => {
  const [showPassword,setShowPassword]=useState(false);
  const clickk=()=>{
    setShowPassword(!showPassword);
  }
  return (
    <div>
      <input type={showPassword?"test":"password"} placeholder='Enter Your PassWord Here .. '/>
      <button onClick={clickk}>{showPassword?"Hide":"Show"}</button>
    </div>
  )
}

export default App