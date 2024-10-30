import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Trade from './pages/Trade';
import Landing from './Layouts'

const Router: React.FC = () => (
    <Routes>
        <Route path='/' element={<Landing />}>
            <Route index element={<Home />} />
            <Route path="/trade" element={<Trade />} />
        </Route>
    </Routes>
);

export default Router;