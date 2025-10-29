import React,{useState} from 'react'
import './Todo.css'
import Task from './Task';

const Todo = () => {

    // For input value
    const [input, setinput] = useState({ id: "", content: "" });
    const handleChange = (e) => {
        setinput({id:e.target.value, content:e.target.value})
    }

    const getLocalStorage = () => { 
        let list = localStorage.getItem("Todo");
        if(list){
            return JSON.parse(localStorage.getItem("Todo"));
        }
        else{
            return [];
        }
    }

    // For task array
    const [task, settask] = useState(getLocalStorage());


    const handleFormDefault = (event) => {
        event.preventDefault();
        const {id,content} = input;
        if(!content){
            return;
        }
        
        //checks whether the user Input is already exist in task array or not
        const todoContentMatched = task.find((x) => x.content === content);
        if( todoContentMatched) {
            return  setinput({id:"", content:""});
        }

        else{
            settask((pre) => [...pre,{id:id, content:content}])
        }
        setinput({id:"", content:""})
    } 

    //Clear button
    const handleBtn = () => {
        settask([])
    }

    //local storage
    localStorage.setItem("Todo",JSON.stringify(task));

  return (
    <div>
      <section className="container">
        <h1>Todo List</h1>

        <section className="todoForm">
            <form onSubmit={handleFormDefault}>
                <div>
                    <input type="text" value={input.content} onChange={handleChange}/>
                </div>
                <div>
                    <button type='submit'>Add Task</button>
                </div>
            </form>
        </section>

        {/* Tasks */}
        <section>
            {task.map((items) => {
                return(
                    <ul key={items.id}>
                        <Task task={items.content} tasks={task} set={settask}/>
                    </ul>
                )
            })}
        </section>

        <button className='clear-btn' onClick={handleBtn}>Clear All</button>
      </section>
    </div>
  )
}

export default Todo
