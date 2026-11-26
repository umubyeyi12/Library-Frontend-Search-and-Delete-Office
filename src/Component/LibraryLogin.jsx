import React,{useState} from 'react'
import LibraryButton from './LibraryButton';
import { useNavigate } from 'react-router-dom';
function LibraryLogin() {
    const[userName,setUserName]=useState("");
    const[password,setPassword]=useState("");
    const[email,setEmail]=useState("");
    const[StudentId,setStudentId]=useState("");
    const[hasAccount,setHasAccount]=useState("true");
    const navigate=useNavigate();
    function loginCheck() { 
      if (userName==="admin" && password==="1234") {
        navigate("/main");
      }else{alert("invalid credentials")}
    }
    function navigateBetweenLoginAndSignUp(){setHasAccount(!hasAccount)}
  return (
   
    <>
     { hasAccount ?(
    <div style={({border:"3px solid darkBlue"})}>
      <div> <h1>Sign in</h1> </div>
      <label>UserName:</label><input type='text' placeholder='enter userName'onChange={e=>setUserName(e.target.value)}/><br/>
      <label>password:</label><input type='password' placeholder='enter password' onChange={e=>setPassword(e.target.value)}/><br/>
      <LibraryButton buttonAction={navigateBetweenLoginAndSignUp} buttonLabel="Don't you have an Account?"/>

    <LibraryButton buttonLabel="Login" buttonAction={loginCheck}/>
    </div>
    ):(
      <div style={({border:"3px solid darkBlue", marginTop:"200px"})}>
      <div> <h1>Sign up</h1> </div>
      <label> Student Id:</label><input type='text' placeholder='enter userName'onChange={e=>setUserName(e.target.value)}/><br/>
      <label>password:</label><input type='password' placeholder='enter password' onChange={e=>setPassword(e.target.value)}/><br/>

    <LibraryButton buttonLabel="Login" buttonAction={loginCheck}/>
    <LibraryButton buttonAction={navigateBetweenLoginAndSignUp} buttonLabel="already has account" />
    </div>
    )
    }
    </>
    )
    
  
}

export default LibraryLogin
