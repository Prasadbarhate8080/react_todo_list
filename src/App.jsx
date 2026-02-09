import { v4 as uuidv4 } from 'uuid';
import { useState ,useEffect} from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import Navbar from "./components/Navbar.jsx";

function App() {
 
  const [todo, setTodo] = useState("");
  const [todos, setTodos] = useState([]);
  useEffect(() => {
    let todoString=localStorage.getItem("todos");
    if(todoString)
    {
      let todos=JSON.parse(localStorage.getItem("todos"));
      setTodos(todos);
    }
  }, [])
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);
  
  const saveToLocalStorage=() => {
    localStorage.setItem("todos",JSON.stringify(todos))
  }
  

  const handleEdit = (e,id) => {
    let t=todos.filter(i=>i.id===id)
    setTodo(t[0].todo);
    let newTodos=todos.filter(item=>{
      return item.id!=id;
    })
    setTodos(newTodos);
    saveToLocalStorage();
  };
  const handleDelete = (e,id) => {
    console.log(id);
    let newTodos=todos.filter(item=>{
      return item.id!=id
    })
    setTodos(newTodos);
    saveToLocalStorage();
    
  };
  const handleAdd = () => {
    setTodos([...todos,{id:uuidv4(),todo,isCompleted:false}]);
    setTodo("");
    
    saveToLocalStorage();
  };
  const handleCheckBox=((e)=>{
    let id1=e.target.name;
    
    let index=todos.findIndex(item=>{

      return item.id==id1
    })
    console.log(index);
    let newTodos=[...todos];
    newTodos[index].isCompleted=!newTodos[index].isCompleted;
    setTodos(newTodos)
    });
    
    const handleChange = (e) => {
    setTodo(e.target.value);
    
    saveToLocalStorage();
  };
  return (
    <>
      <Navbar />
      <div className="container bg-violet-100 min-h-[80vh] mx-auto my-5 p-5">
        <div>
          <span className="font-bold">Add a Todo</span>
        </div>
        <div>
          <input
            onChange={handleChange}
            value={todo}
            type="text"
            className="bg-white rounded-sm w-1/2"
          />
          <button
            onClick={handleAdd}
            disabled={todo.length<3}
            className="bg-violet-900 text-white ml-5 px-2 py-1 disabled:bg-violet-400 rounded-md"
          >
            Save
          </button>
        </div>
        <div className="my-5">
          <span className="font-bold">Your Todos</span>
          {todos.length==0 && <div className='m-5'>No todos to display</div>}
          {todos.map((item,index)=>{

          return <div className="w-1/2 flex justify-between my-3" key={index}>
           
            <div className='flex justify-center items-center gap-4'><input name={item.id} checked={item.isCompleted} onChange={handleCheckBox} type="checkbox" /> <span className={item.isCompleted?"line-through":""}>{item.todo}</span></div>
            <div className='flex h-full'>
              <button
                onClick={(e)=>{handleEdit(e,item.id)}}
                className="bg-violet-900 text-white ml-5 px-2 py-1 rounded-md"
              >
                Edit
              </button>
              <button
                onClick={(e)=>{handleDelete(e,item.id)}}
                className="bg-violet-900 text-white ml-5 px-2 py-1 rounded-md"
              >
                Delete
              </button>
            </div>
          </div>
            })}
        </div>
      </div>
    </>
  );
}
export default App;
