import { useEffect, useState } from 'react'

const BACKEND_URL = 'http://localhost:8000'

export default function Welcome() {
  const [status, setStatus] = useState('loading...')

  useEffect(() => {
    fetch(`${BACKEND_URL}/health`)
      .then((res) => res.json())
      .then((data) => setStatus(data.status))
      .catch(() => setStatus('error: could not reach backend'))
  }, [])

  return (
    <section id="center">
      <h1>RoleReader</h1>
      <button>Login</button>
      <button>Register</button>
      <p>
        Backend health check: <code>{status}</code>
      </p>
    </section>
  )
}

