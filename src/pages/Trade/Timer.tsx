import React, { useEffect, useState, useContext } from 'react';
import { CountdownCircleTimer } from "react-countdown-circle-timer";

import { GameContext } from '../../context/gameContext';
import LoadingGif from "../../assets/gif/loading.gif";
import "./index.css";

const renderTime = ({ remainingTime }: { remainingTime: number }, canBet: boolean | undefined) => {
    if (remainingTime === 0) {
        return <img src={LoadingGif} alt='loading' width={100} />;
    }

    return (
        <div className="w-full flex items-center flex-col">
            <div className={`text-black text-2xl md:text-4xl font-bold ${remainingTime < 6 && canBet && 'animate-infinite-timer'}`}>{remainingTime} sec</div>
            <div className="text-black text-lg sm:text-2xl md:text-3xl font-bold">Remaining</div>
        </div>
    );
};

const Timer = () => {
    const context = useContext(GameContext);
    return (
        <div className='timer'>
            <CountdownCircleTimer
                key={context?.timeController.timer}
                isPlaying
                size={190}
                duration={context?.timeController.duration || 30}
                initialRemainingTime={context?.timeController.remainingTime || 30}
                colors={['#22E429', '#F7B801', '#A30000', '#A30000']}
                colorsTime={[30, 10, 5, 0]}
            >
                {({ remainingTime }: { remainingTime: number }) => renderTime({ remainingTime }, context?.timeController.canBet)}
            </CountdownCircleTimer>
        </div>
    )
};

export default Timer;