import React,{useState} from 'react'
import './Task.css'
import { ImCross } from "react-icons/im";
import { FaCheck } from "react-icons/fa";

const Task = (props) => {

  const handleRemove = () => {
    let update = props.tasks.filter((x) => x.content !== props.task)
    props.set(update);
  }

  const [line, setline] = useState({textDecoration: "none"})
  
  const handleLine = () => {
    if(line.textDecoration === "none"){
       setline({textDecoration: "line-through"})
    }
    else{
      setline({textDecoration: "none"})
    }
  }
  return (
            <li className="item">
                <span style={line}>{props.task}</span>
                <div className="icons">
                    <FaCheck onClick={handleLine} style={{fontSize:"20px", cursor:"pointer", marginLeft:"10px", color:'green'}}/>
                    <ImCross onClick={handleRemove} style={{fontSize:"17px", cursor:"pointer", marginLeft:"10px", color:"red"}}/>
                </div>
            </li>
  )
}

export default Task
