import React from "react"; //importando libreria de React
import { BiEdit } from "react-icons/bi" // importa icono de editar
import { AiFillDelete } from "react-icons/ai" // importa icono de eliminar

// componente Todo-visualiza tarea
const ToDo = ({ text, updateMode, deleteToDo }) => { 
  return( //
		<div className="todo"> 
			<div className="text">{text}</div> 
			<div className="icons">
				<BiEdit className="icon" onClick={updateMode} />
				<AiFillDelete className='icon' onClick={deleteToDo} />
			</div>
		</div>
	)
}

export default ToDo // Exporta componente ToDo