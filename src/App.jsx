import { Routes, Route, NavLink } from 'react-router-dom'
import HomePage from './pages/HomePage'
import Practice1 from './pages/Practice1'
import Practice2 from './pages/Practice2'
import Practice3 from './pages/Practice3'
import Practice4 from './pages/Practice4'
import Practice5 from './pages/Practice5'
import Practice6 from './pages/Practice6'
import Practice7 from './pages/Practice7'
import './App.css'

function App() {
  return (
    <>
      <nav className="gnb">
        <NavLink to="/" className="gnb-logo" end>
          React 기초 실습
        </NavLink>
        <div className="gnb-links">
          <NavLink to="/practice/1">실습 1</NavLink>
          <NavLink to="/practice/2">실습 2</NavLink>
          <NavLink to="/practice/3">실습 3</NavLink>
          <NavLink to="/practice/4">실습 4</NavLink>
          <NavLink to="/practice/5">실습 5</NavLink>
          <NavLink to="/practice/6">실습 6</NavLink>
          <NavLink to="/practice/7">실습 7</NavLink>
        </div>
      </nav>

      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/practice/1" element={<Practice1 />} />
          <Route path="/practice/2" element={<Practice2 />} />
          <Route path="/practice/3" element={<Practice3 />} />
          <Route path="/practice/4" element={<Practice4 />} />
          <Route path="/practice/5" element={<Practice5 />} />
          <Route path="/practice/6" element={<Practice6 />} />
          <Route path="/practice/7" element={<Practice7 />} />
        </Routes>
      </main>
    </>
  )
}

export default App
