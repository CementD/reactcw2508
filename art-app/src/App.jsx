// App.js
import { BrowserRouter, Routes, Route, Link, useLocation, useNavigate } from "react-router-dom";
import Artist from './components/Artist';
import WorldWonders from './components/WorldWonders';
import './App.css';

function Navigation() {
  const location = useLocation();
  const navigate = useNavigate();

  const showMainMenu = location.pathname === '/';
  const isInsideSubPage = location.pathname !== '/';

  return (
    <nav>
      {showMainMenu && (
        <>
          <Link to="/artist">Famous artist</Link> |{" "}
          <Link to="/worldwonders">Seven Wonders of the Ancient World</Link>
        </>
      )}
      {isInsideSubPage && (
        <button onClick={() => navigate(-1)} style={{ marginLeft: '10px' }}>Back</button>
      )}
    </nav>
  );
}

function Home() {
  return <h1>Welcome! Choose a section above.</h1>;
}

function App() {
  return (
    <BrowserRouter>
      <Navigation />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/artist/*" element={<Artist />} />
        <Route path="/worldwonders/*" element={<WorldWonders />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;