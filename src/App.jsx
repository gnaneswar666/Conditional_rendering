import {React,useState} from 'react'
import "./App.css"
const App = () => {
  
  const isOnline=true ;
  const [tab,setTab]=useState("home");



  // fro error Message if no name
  const [name,setName]=useState("");
  const[msg,setMsg] =useState("");
  const [type,setType] =useState("");
  function check(){
    if(name.trim()===''){
      setMsg("Please Enter Your Name");
      setType("error")
    }
    else{
       setMsg("Name Looks Good");
      setType("success")
    }
  }
  return (
    <div> 


        <div>
           {/* <button className={isOnline?'active':'inactive'}> {isOnline?"Online":"Offline"}</button>*/}
         <button className={tab=="home"?"Active-Nabar":""} onClick={()=>setTab("home")}> Home</button>
         <button className={tab=="about"?"Active-Nabar":""} onClick={()=>setTab("about")}> About</button>
         <button className={tab=="contact"?"Active-Nabar":""} onClick={()=>setTab("contact")}> Contact</button>
        <h1>{tab}</h1>
        </div>
        <div>
          <input type="text" placeholder="Enter your Name: " onChange={(e)=>setName(e.target.value)}/>
            <button onClick={check}>Submit</button>

          <h3> {msg&&(<p className={type}> {msg}</p>)}</h3>
        </div>
    </div>
  )
}

export default App