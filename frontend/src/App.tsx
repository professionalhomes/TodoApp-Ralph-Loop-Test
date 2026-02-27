import { useEffect, useState } from 'react'

type Todo = { id: number; text: string; done: boolean }

function App() {
  const [todos, setTodos] = useState<Todo[]>([])
  const [text, setText] = useState("")
  const [status, setStatus] = useState("READY")

  useEffect(() => {
    fetch('/todos')
      .then(r => r.json())
      .then((data: Todo[]) => setTodos(data))
      .catch(() => setStatus("ERROR"))
  }, [])

  function addTodo() {
    if (!text) return

    fetch('/todos', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text }),
    })
      .then(r => r.json())
      .then((todo: Todo) => {
        setTodos(prev => [...prev, todo])
        setText("")
        setStatus("TODO ADDED")
      })
      .catch(() => setStatus("ERROR"))
  }

  function markDone(id: number) {
    fetch(`/todos/${id}/done`, { method: 'PUT' })
      .then(r => r.json())
      .then((updated: Todo) => {
        setTodos(prev => prev.map(t => t.id === updated.id ? updated : t))
        setStatus("TODO COMPLETED")
      })
      .catch(() => setStatus("ERROR"))
  }

  return (
    <div style={{padding:40,fontFamily:"Arial"}}>

      <h1>Ralph Test UI</h1>

      <div style={{
        padding:10,
        marginBottom:20,
        background:
          status === "READY" ? "gray" :
          status === "TODO ADDED" ? "orange" :
          status === "ERROR" ? "red" :
          "green",
        color:"white"
      }}>
        STATUS: {status}
      </div>

      <input
        value={text}
        onChange={e => setText(e.target.value)}
        placeholder="Enter todo"
      />

      <button onClick={addTodo}>
        Add Todo
      </button>

      <ul>
        {todos.map(t => (
          <li key={t.id}>
            {t.done ? "✅" : "⬜"} {t.text}

            {!t.done && (
              <button onClick={() => markDone(t.id)}>
                Done
              </button>
            )}
          </li>
        ))}
      </ul>

    </div>
  )
}

export default App