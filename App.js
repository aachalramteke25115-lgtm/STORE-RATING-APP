import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Login from './pages/Login';
import Signup from './pages/Signup';
import StoresList from './pages/StoresList';
import AdminDashboard from './pages/AdminDashboard';
import StoreOwnerDashboard from './pages/StoreOwnerDashboard';
import Nav from './components/Nav';
function App(){
return (
<div>
<Nav />
<Routes>
<Route path="/" element={<StoresList/>} />
<Route path="/login" element={<Login/>} />
<Route path="/signup" element={<Signup/>} />
<Route path="/admin" element={<AdminDashboard/>} />
<Route path="/owner" element={<StoreOwnerDashboard/>} />
</Routes>
</div>
);
}
export default App;
