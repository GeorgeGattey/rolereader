import { Routes, Route, Link } from 'react-router-dom'
import './App.css';
import Home from './pages/Welcome';
import Page2 from './pages/Page2';
import Welcome from './pages/Welcome';

const BACKEND_URL = 'http://localhost:8000'

export default function App() {
  return(
  <>
    <nav>
      <Link to="/">Welcome</Link>
      {' | '}
      <Link to="/2">Page2</Link>
    </nav>

    <main>
      <Routes>
        <Route path="/" element={<Welcome />} />
        <Route path="/2" element={<Page2 />} />

        <Route path="*" element={<h1>404 - Page Not Found</h1>} />
      </Routes>
    </main>
  </>
  );
}
