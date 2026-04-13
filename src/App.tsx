import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import AppFrame from './components/layout/AppFrame';
import Welcome from './pages/Welcome';
import SignIn from './pages/SignIn';
import SignUp from './pages/SignUp';
import Home from './pages/Home';
import Catalog from './pages/Catalog';
import ProductDetails from './pages/ProductDetails';
import Profile from './pages/Profile';
import './index.css';

const App: React.FC = () => {
  return (
    <Router basename="/worksshoes">
      <Routes>
        <Route element={<AppFrame />}>
          <Route path="/" element={<Welcome />} />
          <Route path="/signin" element={<SignIn />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/home" element={<Home />} />
          <Route path="/catalog" element={<Catalog />} />
          <Route path="/product/:id" element={<ProductDetails />} />
          <Route path="/profile" element={<Profile />} />
        </Route>
      </Routes>
    </Router>
  );
};

export default App;