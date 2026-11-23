import { useEffect, useState } from 'react'
import { supabase } from './lib/supabaseClient'
import './App.css'

const BACKEND_URL = 'http://localhost:8000'

async function testRegister() {
  const { data, error } = await supabase.auth.signUp({
    email: 'test@example.com',
    password: 'testpassword123',
  })
  console.log('data:', data)
  console.log('error:', error)
}

async function testLogin() {
  const { data, error } = await supabase.auth.signInWithPassword({
    email: 'test@example.com',
    password: 'testpassword123',
  })
  console.log('session:', data.session)
  console.log('error:', error)
}

async function testMe() {
  const { data } = await supabase.auth.getSession()
  const token = data.session?.access_token

  const res = await fetch('http://localhost:8000/me', {
    headers: { Authorization: `Bearer ${token}` },
  })
  const json = await res.json()
  console.log('response:', json)
}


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
      <button onClick={testLogin}>Login</button>
      <button onClick={testRegister}>Register</button>
      <button onClick={testMe}>JWT</button>
      <p>
        Backend health check: <code>{status}</code>
      </p>
    </section>
  )
}

export default App
