import React from 'react'
import { useNavigate } from 'react-router-dom'

const About = () => {
    const navigate=useNavigate();
    function ClickHandler(){
        navigate("/dashboard")
    }
  return (
    <div>
        
        <button onClick={ClickHandler}>Move to Dashboard</button>
    </div>
  )
}

export default About