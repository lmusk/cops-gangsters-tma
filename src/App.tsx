import React from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import useSound from 'use-sound';

import Routes from './routes';
import PlaySound from "./assets/sounds/playgame.mp3";

const App: React.FC = () => {
    const [Play] = useSound(PlaySound,{volume:0.1});

    React.useEffect(() => {
        Play();
        const interval = setInterval(() => {
            Play();
        }, 216000);

        return () => {
            clearInterval(interval);
        };
    }, [Play])
    return (
        <Router>
            <Routes />
        </Router>
    )
}

export default App;