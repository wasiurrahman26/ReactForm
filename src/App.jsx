import { useState } from 'react'

import './App.css'
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import { color } from '@mui/system';

function App() {
    let [info,setInfo]=useState({
      name:"",
      email:"",
      contact:"",
      message:"",
    });
    let[error ,setError]=useState("");
    let[issubmit,setIssubmit]=useState("");
   
    let handleChange=(event)=>{
      setInfo((prev)=>{
        return {...prev,[event.target.name]:event.target.value};
      })
      setIssubmit("");
      setError("");
    }
    function validateEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}
    let handlesubmit=async(event)=>{
      event.preventDefault();
      setIssubmit("submitting");
        const response = await fetch("https://vernanbackend.ezlab.in/api/contact-us/", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    name: info.name,
    email: info.email,
    contact: info.contact,
    message: info.message,
  }),
});



  if(!validateEmail(info.email))
  {
    setError("invalid email");
     setInfo({
      name:"",
      email:"",
      contact:"",
      message:""
    })
  }
  else if(response.status==200 || response.status==201)
  {
    setIssubmit("Form submit");
    setInfo({
      name:"",
      email:"",
      contact:"",
      message:""
    })
  }

      
    }
  return (
    <><form onSubmit={handlesubmit}>
       <TextField id="outlined-basic" label="Name" variant="outlined" value={info.name} required name='name'  onChange={handleChange}/><br /><br />
        <TextField id="outlined-basic" label="email" variant="outlined" value={info.email}  required name='email'  onChange={handleChange}/><br /><br />
        <TextField id="outlined-basic" label="contact" variant="outlined" value={info.contact} required  name='contact'    onChange={handleChange}/><br /><br />
         <TextField id="outlined-basic" label="message" variant="outlined" value={info.message} required  name="message"  onChange={handleChange}/><br /><br />
          <Button type="submit" variant="contained">Submit</Button>
         {issubmit && <p style={{color:"green"}}>{issubmit}</p>}
         {error && <p style={{color:"red"}}>{error}</p>}
    </form>
      
    </>
  )
}

export default App
