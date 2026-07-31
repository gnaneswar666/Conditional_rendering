import {React,useState} from 'react'
import "./App.css"
const App = () => {
  const [show,setShow]=useState(false);
  const toggle=()=>{
    setShow(!show)
  }

  return (
    <div>
      <button onClick={toggle}>Toggle</button>
      {show&&(<p>This is Secret Message</p>)}
    
    </div>
  )
}

export default App