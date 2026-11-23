import { useEffect, useState } from 'react'

const BACKEND_URL = 'http://localhost:8000'

export default function Page2() {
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
        <p1>This is page 2</p1>
        <p>
          Backend health check: <code>{status}</code>
        </p>
      </section>
    )
  }