import axios from 'axios' // importa libreria axios 

const baseURL = "https://mern-todo-app-backend-1-3.onrender.com" // URL del servirdor

//Obtiene todas las tareas
const getAllToDo = (setToDo) => { 
	axios
	.get(baseURL)
	.then(({ data }) => {
		console.log('data  ---> ', data);
		setToDo(data); 
	})
	.catch((err) => console.log(err))
}

//Agrega una tarea
const addToDo = (text, setText, setToDo) => {
	axios
	.post(`${baseURL}/save`, {text})
	.then((data) => {
		console.log(data)
		setText("")
		getAllToDo(setToDo)
	})
	.catch((err) => console.log(err))
}

//Actualiza la  tarea
const updateToDo = (toDoId, text, setText, setToDo, setIsUpdating) => {
	axios
	.post(`${baseURL}/update`, { _id: toDoId, text })
	.then((data) => {
		setText("")
		setIsUpdating(false)
		getAllToDo(setToDo)
	})
	.catch((err) => console.log(err))
}

//Elimnina la tarea 
const deleteToDo = (_id, setToDo) => {
	axios
		.post(`${baseURL}/delete`, { _id })
		.then((data) => {
			console.log(data)
			getAllToDo(setToDo)
		})
		.catch((err) => console.log(err))
}

//Exporta funciones
export { getAllToDo, addToDo, updateToDo, deleteToDo } 



