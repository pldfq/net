import { Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home'
import PostDetail from './pages/PostDetail'
import Categories from './pages/Categories'
import './App.css'

function App() {
  return (
    <div className="app">
      <nav className="navbar">
        <div className="nav-container">
          <Link to="/" className="logo">
            我的博客
          </Link>
          <div className="nav-links">
            <Link to="/">首页</Link>
            <Link to="/categories">分类</Link>
          </div>
        </div>
      </nav>

      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/post/:id" element={<PostDetail />} />
          <Route path="/categories" element={<Categories />} />
        </Routes>
      </main>

      <footer className="footer">
        <p>&copy; 2025 我的博客. All rights reserved.</p>
      </footer>
    </div>
  )
}

export default App

