import React from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import useSound from 'use-sound';

import Routes from './routes';
import PlaySound from "./assets/sounds/play.mp3";

const App: React.FC = () => {
    const [Play] = useSound(PlaySound, { volume: 1 });

    React.useEffect(() => {
        Play();
        const interval = setInterval(() => {
            Play();
        }, 3000);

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