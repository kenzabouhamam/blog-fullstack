import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Navbar from './components/Navbar';
import Home       from './pages/Home';
import PostDetail from './pages/PostDetail';
import NewPost    from './pages/NewPost';
import EditPost   from './pages/EditPost';
import Login      from './pages/Login';
import Register   from './pages/Register';
import NotFound   from './pages/NotFound';
import './App.css';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Navbar />
        <Routes>
          {/* Routes publiques */}
          <Route path="/"          element={<Home />} />
          <Route path="/posts/:id" element={<PostDetail />} />
          <Route path="/login"     element={<Login />} />
          <Route path="/register"  element={<Register />} />

          {/* Routes protégées — JWT requis */}
          <Route path="/new" element={
            <ProtectedRoute><NewPost /></ProtectedRoute>
          } />
          <Route path="/posts/:id/edit" element={
            <ProtectedRoute><EditPost /></ProtectedRoute>
          } />

          {/* 404 */}
          <Route path="*" element={<NotFound />} />
        </Routes>
        <footer className="footer">
          <p>© 2025 <span>Bouhamam Kenza</span> · React + Express + MongoDB + JWT</p>
        </footer>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
