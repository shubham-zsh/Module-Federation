import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Home from './Home';
import ReactTodo from './ReactTodo';
import AngularRemote from './AngularRemote';

function App() {
  return (
    <BrowserRouter>
      <div style={{ padding: '1rem', fontFamily: 'sans-serif' }}>
        <h1>Micro Frontend Demo (React Host)</h1>

        <nav style={{ display: 'flex', gap: '1rem', marginBottom: '1rem' }}>
          <Link to="/">Home</Link>
          <Link to="/react-todo">React TODO</Link>
          <Link to="/angular-remote">Angular Remote</Link>
        </nav>

        <hr />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/react-todo" element={<ReactTodo />} />
          {/* Angular micro frontend will go here later */}
          <Route path="/angular-remote" element={<AngularRemote />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
