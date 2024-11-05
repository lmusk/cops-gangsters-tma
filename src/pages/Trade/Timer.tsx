import React, { useEffect, useState, useContext } from 'react';
import { CountdownCircleTimer } from "react-countdown-circle-timer";

import { GameContext } from '../../context/gameContext';
import LoadingGif from "../../assets/gif/loading.gif";

const RenderTime = ({ remainingTime, canBet }: { remainingTime: number, canBet: boolean | undefined }) => {
    const [time, setTime] = useState<string>(remainingTime.toFixed(0));

    useEffect(() => {
        setTime(remainingTime.toFixed(0));
        const intervalId = setInterval(() => {
            setTime((prevTime) => {
                if (Number(prevTime) > 0) {
                    return (Number(prevTime) - 1).toFixed(0);
                } else {
                    clearInterval(intervalId);
                    return '0';
                }
            });
        }, 1000);
        return () => clearInterval(intervalId);
    }, [remainingTime]);

    return (
        <div className="w-full flex items-center flex-col">
            {time === '0' ? (
                <img src={LoadingGif} alt='loading' width={100} />
            ) : (
                <>
                    <div className={`text-[red] text-5xl md:text-4xl font-bold ${Number(time) < 6 && canBet && 'animate-infinite-timer'}`}>{time}</div>
                    <p className='text-[#ccc] font-bold'>SEC</p>
                </>
            )}
        </div>
    );
};

const Timer = () => {
    const context = useContext(GameContext);
    const [remainingTime, setRemainingTime] = useState<number>(30);

    useEffect(() => {
        setRemainingTime(context?.timeController.remainingTime || 30);
    }, [context?.timeController.remainingTime]);

    return (
        <div className='timer flex flex-col'>
            <RenderTime remainingTime={remainingTime} canBet={context?.timeController.canBet} />
        </div>
    )
};

export default Timer;