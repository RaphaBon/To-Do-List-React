import { useEffect, useState } from "react"

import "./Home.css"

const Home = () => {

  // States
  const [list, setList] = useState(() => {
    const savedTask = localStorage.getItem("tasks")
    return savedTask ? JSON.parse(savedTask) : []
  })

  const [taskName, setTaskName] = useState("")

  {/* Pegar toda a lista de elementos salvo no localStorage da página já que nao temos BD ainda */ }

  {/* Salvar no localStorage */}
  useEffect(() => {
      localStorage.setItem("tasks", JSON.stringify(list))
  }, [list])

  // Cada clique altera o estado
  const toggleTask = (id) => {
    setList((prevList) => prevList.map((item) => (
      item.id === id ? { ...item, completed: !item.completed } : item
    )))
  }

  // Ao enviar o formulário
  const handleSubmit = (e) => {
    e.preventDefault()

    //Cria nova tarefa e add na lista
    const newTask = {
      id: Date.now(),
      name: taskName,
      completed: false
    }

    setList((prevList) => [...prevList, newTask])
    setTaskName("")
  }

  return (
    <>
      <h1>Lista de Afazeres!</h1>

      <div className="addTask">
        <form onSubmit={handleSubmit}>
          <input type="text" name="task" id="task" placeholder="Digite sua tarefa" value={taskName}
            onChange={(e) => setTaskName(e.target.value)} required />
          <button>Adicionar</button>
        </form>
      </div>

      <div className="list">
        {list.map((item) => (
          <p key={item.id}>
            <span className={item.completed ? "completed" : ""}>{item.name}</span>
            <button onClick={() => toggleTask(item.id)} className={item.completed ? "square active" : "square"}></button>
          </p>
        ))}
      </div>
    </>
  )
}

export default Home