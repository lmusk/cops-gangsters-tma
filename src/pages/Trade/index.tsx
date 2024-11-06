import { useEffect, useState, useContext } from 'react'

import { GameContext } from '../../context/gameContext';
import { socket } from '../../context/gameContext';
import { getTimeData } from '../../apis/bettingApis';
import Timer from './Timer';
import { AuthModal } from '../../components/AuthModal';
import CountUp from 'react-countup';
import copsWinPng from '../../assets/image/cop_win.png';
import gangWinPng from '../../assets/image/gang_win.png';
import copButton from '../../assets/image/cop_Button.png';
import gangButton from '../../assets/image/gang_Button.png';
import jackportBoard from '../../assets/image/jackpot_Info.png';
import up from '../../assets/image/up.png'
import down from '../../assets/image/down.png'
import winningPlaceholder from '../../assets/image/winning_Placeholder.png'
import gameAnimation from "../../assets/gif/Blad-Game-Animation.gif";

import "./index.css";

export default function Trade() {
    const context = useContext(GameContext);
    const [userHidden, setUserHidden] = useState<boolean>(false);
    const [winState, setWinState] = useState<boolean>(false);
    const betAmount: number[] = [1, 3, 5, 7, 10, 15, 25];
    const toggleModal = () => {
        context?.setOpenModal(!context.openModal);
    };

    const [selectedBetAmount, setSelectedBetAmount] = useState<number>(5);
    useEffect(() => {
        // getTimeData().then(result => {
        //     console.log(result.data, 'result')
        // })
        socket.emit('join_bet_room');
    }, []);

    useEffect((() => {
        setTimeout(() => {
            context?.setBetResult({
                ...context?.betResult,
                visible: false
            })
        }, 4000);
    }), [context?.betResult.visible])

    const placeBet = (choice: boolean) => {
        if (context?.authorized) {
            if (context?.timeController.canBet) {
                socket.emit('place_bet_tg', {
                    wallet_address: context.walletAddress,
                    user_name: context.userName,
                    choice,
                    bet_amount: selectedBetAmount
                });
            }
        } else {
            context?.setOpenModal(true);
        }
    }

    useEffect(() => {
        setWinState(true);
        setTimeout(() => {
            setWinState(false);
        }, 3000);
    }, [context?.betResult])

    const formatValue = (value: number) => value.toFixed(2);

    return (
        <div className='w-full flex flex-col justify-center items-center'>
            <div className={`${userHidden ? 'game-container-bg' : 'game-container-sm'}`}>
                <div className={`${userHidden ? 'game-box-bg' : 'game-box-sm'}`}>
                </div>
                <div className='game-box-border'>
                    <div className='game-box-header'>
                        <p className='text-[yellow] font-bold text-3xl sm:text-5xl pt-3'>{context?.totalAmounts && context?.totalAmounts.totalCopsAmount > 0 ? context?.totalAmounts.totalBetAmount * context?.totalAmounts.totalGangAmount / context?.totalAmounts.totalCopsAmount : 200}%</p>
                        <div className='timer'>
                            <Timer />
                        </div>
                        <p className='text-[yellow] font-bold text-3xl sm:text-5xl pt-3'>{context?.totalAmounts && context?.totalAmounts.totalGangAmount > 0 ? context?.totalAmounts.totalBetAmount * context?.totalAmounts.totalCopsAmount / context?.totalAmounts.totalGangAmount : 200}%</p>
                    </div>
                    <div className='game-box-result'>
                        <div className='game-box-winner'>
                            Juicey just won <b>10,000 BLAD CHIPS, CONGRATULATION!</b>
                        </div>
                        <div className='flex flex-row items-end px-2 gap-2'>
                            <div className='relative flex flex-row justify-center w-[40%] md:w-[35%] text-center font-bold h-[80px] pt-[36px] px-1'>
                                <img src={jackportBoard} className='absolute top-0 left-0 -z-10' alt="jackportBoard" />
                                <p className='text-white text-lg'>${context?.jackpot || 0}</p>
                            </div>
                            <div className='w-[60%] md:w-[65%] flex flex-col md:gap-1 lg:gap-2 justify-center items-center'>
                                <div className='w-full flex flex-row justify-end gap-3'>
                                    <span className='text-[12px] md:text-base lg:text-lg text-white font-bold m-0'>All Time Wins : </span>
                                    <span className='text-[12px] md:text-base lg:text-lg text-[#5352e7] font-bold'>44.4.4</span>
                                </div>
                                <div className='w-full flex flex-row justify-end gap-3'>
                                    <span className='text-[12px] md:text-base lg:text-lg text-white font-bold m-0'>LIVE PLAYER COUNT: </span>
                                    <span className='text-[12px] md:text-base lg:text-lg text-[#c92b2a] font-bold'>{context?.onlineUserCount || 0}</span>
                                </div>
                                <div className='pt-1 flex flex-row items-center gap-[2px]'>
                                    {context?.gameResults.map((result, index) => {
                                        return <img key={'result' + index} className='w-[15%]' src={result === 1 ? up : down} alt="up" />
                                    })}
                                </div>
                            </div>
                        </div>
                        <div className="blcok sm:hidden flex font-bold flex-row px-[5%] md:px-[15%] items-end justify-between w-full">
                            <p className='text-sm text-nowrap md:text-lg lg:text-xl text-[#d8401e]'>{context?.copsUsers.length} Player</p>
                            <div className='flex flex-row gap-6'>
                                <p className='pb-1 text-base md:text-xl lg:text-3xl text-[#f60911]'>{context?.totalAmounts.totalCopsAmount}</p>
                                <p className='pb-1 text-base md:text-xl lg:text-3xl text-[#0c02ea]'>{context?.totalAmounts.totalGangAmount}</p>
                            </div>
                            <div className='text-sm text-nowrap md:text-lg lg:text-xl text-[#127ff3]'>{context?.gangUsers.length} Player</div>
                        </div>
                    </div>
                </div>
            </div>
            <div className={`${!userHidden ? 'flex' : 'hidden'} w-full flex-row gap-[15%] px-5 py-2`}>
                <div className='w-full grid grid-cols-9 gap-[2px]'>
                    {
                        context?.gangUsers.map((item, index: number) => (
                            <div key={`betted-user-cops-${index}`} className={`bet-icon uppercase flex flelx-row justify-center items-center xs:h-[19px] text-white bg-[#ed0000] shadow shadow-[#ed0000] mr-[1px] mt-[1px]`}>
                                {item.userName.slice(0, 1)}
                            </div>
                        ))
                    }
                </div>
                <div className='w-full grid grid-cols-9 gap-[2px]'>
                    {
                        context?.copsUsers.map((item, index: number) => (
                            <div key={`betted-user-gang-${index}`} className={`bet-icon uppercase flex flelx-row justify-center items-center h-[16px] xs:h-[19px] text-white bg-[#0000d8] shadow shadow-[#0000d8] mr-[1px] mt-[1px]`}>
                                {item.userName.slice(0, 1)}
                            </div>
                        ))
                    }
                </div>
            </div>
            <div className='bet_btn_container'>
                <div className='w-full flex justify-center'>
                    <img src={gangButton} onClick={() => placeBet(false)} className="betBtn" alt="gang button" />
                </div>
                <button onClick={() => setUserHidden(!userHidden)} className={`border border-white rounded-[5px] w-10 h-5 flex items-center justify-center text-white text-2xl font-bold z-10`}>{userHidden ? '+' : '-'}</button>
                <div className='w-full flex justify-center'>
                    <img src={copButton} onClick={() => placeBet(true)} className="betBtn" alt="cop button" />
                </div>
            </div>
            <div className='amount_btn'>
                <div className="grid grid-cols-7 w-full">
                    {
                        betAmount.map((i) => (
                            <div key={i} className="p-1 hover:scale-110">
                                <button onClick={() => setSelectedBetAmount(i)} className={`bet-amount-btn ${selectedBetAmount === i ? 'bg-[#80ff00] text-white' : 'text-[#7fb326]'} `}>
                                    <span className='text-base'>$</span>{i}
                                </button>
                            </div>
                        ))
                    }
                </div>
            </div>
            <AuthModal openModal={context?.openModal || false} toggleModal={toggleModal} />
            {winState && <div className='fixed top-0 left-0 right-0 bottom-0'>
                <img src={context?.betResult.winner === 1 ? copsWinPng : gangWinPng} className='h-[885px] w-[445px] absolute top-0 left-0 -z-10' alt="gangWinPng" />
            </div>}
        </div >
    )
}