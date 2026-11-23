import { useEffect, useState } from 'react'
import './App.css'

const BACKEND_URL = 'http://localhost:8000'

function App() {
  const [status, setStatus] = useState<string>('loading...')

  useEffect(() => {
    fetch(`${BACKEND_URL}/health`)
      .then((res) => res.json())
      .then((data) => setStatus(data.status))
      .catch(() => setStatus('error: could not reach backend'))
  }, [])

  return (
    <section id="center">
      <h1>RoleReader</h1>
      <p>
        Backend health check: <code>{status}</code>
      </p>
    </section>
  )
}

export default App
