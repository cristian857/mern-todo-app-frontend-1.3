import { useEffect, useState } from "react"; //importan hooks
import ToDo from "./components/ToDo"; //importa componente ToDo
import { addToDo, getAllToDo, updateToDo, deleteToDo } from "./utils/HandleApi"; //importa funciones

function App() {

  const [toDo, setToDo] = useState([]) //Guarda tareas
  const [text, setText] = useState("") //Guarda el texto de la tarea
  const [isUpdating, setIsUpdating] = useState(false) // Actualizar o crear tarea 
  const [toDoId, setToDoId] = useState("") // Guarda el Id de la tarea

  useEffect(() => {
    getAllToDo(setToDo); //Obtiene las tareas
  }, [])

  const updateMode = (_id, text) => {
    setIsUpdating(true) // Estable mode actualizar tarea
    setText(text) // Actualiza el estado que almacena el  texto de la tarea 
    setToDoId(_id) // Actualiza el estado que almacena el Id de la tarea
  }

  return (
    <div className="App">
      <div className="container">
        <h1>ToDo App</h1>

        <div className="top">
          <input  // Campo para ingresar la tarea
            type="text" 
            placeholder="Add ToDos..." 
            value={text}
            onChange={(e) => setText(e.target.value)} //Almacenado el texto de la tarea
          />
          <div // Botón para actualizar o crear tarea
            className="add"  
            onClick={ isUpdating ? // Actualizar o crear tarea
            () => updateToDo(toDoId, text, setText, setToDo, setIsUpdating) : //Actualiza tarea
            () => addToDo(text, setText, setToDo) } //crea tarea
          > 
            {isUpdating? "Update" : "Add"} 
          </div> 
        </div>

        <div className="list">
         {toDo.map((item) => ( // Lista de las tareas
            <ToDo // visualiza la tarea
              key={ item._id }  
              text={ item.text }
              updateMode={ () => updateMode(item._id, item.text) } 
              deleteToDo={ () => deleteToDo(item._id, setToDo) }
            />
          ))}

        </div>

      </div>
    </div>
  );
}

export default App // Exporta componente
