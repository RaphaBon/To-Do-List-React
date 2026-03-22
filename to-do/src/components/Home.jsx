import { useEffect, useState } from "react"

import "./Home.css"

const Home = () => {

  // States
  const [list, setList] = useState(() => {
    const savedTask = localStorage.getItem("tasks")
    return savedTask ? JSON.parse(savedTask) : []
  })

  const [taskName, setTaskName] = useState("")
  const [priority, setPriority] = useState("baixa")
  const [deadLine, setDeadLine] = useState("")
  const [now, setNow] = useState(Date.now())

  // Salva no localStorage
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(list))
  }, [list])

  // Cada clique altera o estado
  const toggleTask = (id) => {
    setList((prevList) => prevList.map((item) => (
      item.id === id ? { ...item, completed: !item.completed } : item
    )))
  }

  //Delete Task
  const deleteTask = (id) => {
    const confirmDelete = window.confirm("Tem certea que deseja remover esta tarefa ?")

    if (!confirmDelete) {
      return
    }
    else {
      //Percorre todos os elementos da lista e mantem todo que não tem o ID clicado
      setList((prevList) => prevList.filter((item) => item.id !== id))
    }
  }

  // Ao enviar o formulário
  const handleSubmit = (e) => {
    e.preventDefault()

    const newTask = {
      id: Date.now(),
      name: taskName,
      completed: false,
      priority: priority,
      deadLine: deadLine
    }

    setList((prevList) => [...prevList, newTask])
    setTaskName("")
    setPriority("baixa")
    setDeadLine("")
  } 

  {/* Renderiza a cada 1 minuto*/}
  useEffect(() => {
    const interval = setInterval(() => {
      setNow(Date.now())
    }, 60000)

    return () => clearInterval(interval)
  }, [])

  const getTimeRemaining = (deadLine) => {
    const targetDate = new Date(deadLine)
    const diff = targetDate - now

    if(diff <= 0){
      return "Prazo Encerrado"
    }

    const minutes = Math.floor(diff / 1000 / 60)
    const hours = Math.floor(diff / 1000 / 60 / 60)
    const days = Math.floor(diff / 1000 / 60 / 60 / 24)

    if (minutes < 60) {
      return `${minutes} min restantes`
    }

    if (hours < 24) {
      return `${hours} horas restantes`
    }

    return `${days} dias restantes`
  }


  return (
    <>
      <h1>Lista de Afazeres!</h1>

      {/* Add Task */}
      <div className="addTask">
        <form onSubmit={handleSubmit} className="form">
          {/* Name Task */}
          <input type="text" name="task" id="task" placeholder="Digite sua tarefa" value={taskName}
            onChange={(e) => setTaskName(e.target.value)} required />

          {/* Prioridade */}
          <select name="priority" value={priority} onChange={(e) => setPriority(e.target.value)} required>
            <option value="baixa">Baixa</option>
            <option value="media">Média</option>
            <option value="alta">Alta</option>
          </select>

          {/* Prazo */}
          <input type="datetime-local" name="deadLine" value={deadLine}
            onChange={(e) => setDeadLine(e.target.value)}
          />

          <button>Adicionar</button>
        </form>
      </div>

      {/* Completar / Deletar Task */}
      <div className="list">
        <ul>
          {list.map((item) => (
            <li key={item.id}>
              {/* Informações sobre a tarefa */}
              <div className={item.completed ? "task-info completed task" : "task-info" }>
                {/* Nome */}
                <span> {item.name} </span>
                {/* Prioridade */}
                <small className={`priority ${item.priority}`}> Prioridade: {item.priority} </small>
                {/* Prazo */}
                <small className="dead-line"> Prazo: {getTimeRemaining(item.deadLine)} </small>
              </div>

              {/* Ações com a tarefa */}
              <div className="actions">
                {/* Alterar estado de prontidão */}
                <button onClick={() => toggleTask(item.id)} className={item.completed ? "square active" : "square"}></button>
                {/* Excluir */}
                <button onClick={() => deleteTask(item.id)} className="delete"> X </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </>
  )
}

export default Home