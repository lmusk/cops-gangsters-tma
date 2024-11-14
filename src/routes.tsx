import React from 'react';
import { Routes, Route } from 'react-router-dom';
// import Home from './pages/Home';
import Trade from './pages/Trade';
import Layout from './Layouts'
import LeaderBoard from './pages/Leaderboard';

const Router: React.FC = () => (
    <Routes>
        <Route path='/' element={<Layout />}>
            <Route index element={<Trade />} />
            <Route path="/trade" element={<Trade />} />
            <Route path="/leader-board" element={<LeaderBoard />} />
        </Route>
    </Routes>
);

export default Router;