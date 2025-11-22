import React,{useState} from 'react';
import './Todolist.css';
function Todolist(){
    const [Task,setTask]=useState([]);
    const [Newtask,setNewtask]=useState("");
    
    function Handleinput(event){
     setNewtask(event.target.value);
    }
    function Addtask(){
        if(Newtask.trim()!=="")
      setTask(t=>[...t,Newtask]);
      setNewtask("");
    }
    function Deletetask(index){
    const update=Task.filter((element,i)=>i!==index);
    setTask(update);
    }
    function Moveup(index){
        const update=[...Task];
     if(index>0){
        [update[index],update[index-1]]=[update[index-1],update[index]];
        setTask(update);
     }
    }
    function Movedown(index){
         const update=[...Task];
         if(index<Task.length-1)
     [update[index],update[index+1]]=[update[index+1],update[index]];
        setTask(update);
    }
    return(
    <div className="to-do-list">
    <h1>TO-DO-LIST</h1>
    <div>
    <input type="text" placeholder="ENTER TASK..." value={Newtask} onChange={Handleinput}/>
    <button className="add-button" onClick={Addtask}>Add</button>
    </div>
   <ol>
    {Task.map((tasks,index)=>
     <li key={index}>
        <span className="text">{tasks}</span>
        <button className="delete-button" onClick={()=>Deletetask(index)}>Delete</button>
        <button className="move-up" onClick={()=>Moveup(index)}>👆</button>
        <button className="move-down" onClick={()=>Movedown(index)}>👇</button>
        </li>
    )}
   </ol>
    </div>
    );
}
export default Todolist;