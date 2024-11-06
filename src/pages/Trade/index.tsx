import { useEffect, useState, useContext } from 'react'

import { GameContext } from '../../context/gameContext';
import { socket } from '../../context/gameContext';
import Timer from './Timer';
import { AuthModal } from '../../components/AuthModal';
import copsWinPng from '../../assets/image/cop_win.png';
import gangWinPng from '../../assets/image/gang_win.png';
import copButton from '../../assets/image/cop_Button.png';
import gangButton from '../../assets/image/gang_Button.png';
import jackportBoard from '../../assets/image/jackpot_Info.png';
import up from '../../assets/image/up.png';
import down from '../../assets/image/down.png';
import { fcustomCurrency } from "../../utils/format-number";

import "./index.css";

export default function Trade() {
    const context = useContext(GameContext);
    const [userHidden, setUserHidden] = useState<boolean>(false);
    const betAmount: number[] = [1, 5, 10, 20, 40, 70, 100];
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
    };

    useEffect(() => {
        console.log(context?.bigWinner);
    }, [context?.bigWinner]);

    return (
        <div className='w-full flex flex-col justify-center items-center'>
            <div className='game-container'>
                <div className="game-box">
                </div>
                <div className='game-box-border'>
                    <div className='game-box-header'>
                        <p className='text-[yellow] font-bold text-3xl sm:text-5xl pt-3'>{context?.totalAmounts ? ((context?.totalAmounts.totalBetAmount + selectedBetAmount) / (context?.totalAmounts.totalCopsAmount + selectedBetAmount) * 95).toFixed(0) : 200}%</p>
                        <div className='timer'>
                            <Timer />
                        </div>
                        <p className='text-[yellow] font-bold text-3xl sm:text-5xl pt-3'>{context?.totalAmounts ? ((context?.totalAmounts.totalBetAmount + selectedBetAmount) / (context?.totalAmounts.totalGangAmount + selectedBetAmount) * 95).toFixed(0) : 200}%</p>
                    </div>
                    <div className='game-box-result'>
                        {context?.bigWinner.userName !== "" && context?.bigWinner.amount !== 0 &&
                            <div className='game-box-winner'>
                                {context?.bigWinner.userName} just won <b>{fcustomCurrency(context?.bigWinner.amount || 0)} BLAD CHIPS</b>, CONGRATULATION!
                            </div>
                        }
                        <div className='flex flex-row items-end px-2 gap-2'>
                            <div className='relative flex flex-row justify-center w-[40%] md:w-[35%] text-center font-bold pt-[36px] px-2 z-0'>
                                <img src={jackportBoard} className='absolute bottom-0 left-0 z-10' alt="jackportBoard" />
                                <p className='text-white text-lg z-10 pb-[6px]'>{fcustomCurrency(context?.jackpot || 0)}</p>
                            </div>
                            <div className='w-[60%] md:w-[65%] flex flex-col md:gap-1 lg:gap-2 justify-center items-center'>
                                <div className='w-full flex flex-row justify-end gap-3'>
                                    <span className='text-[12px] md:text-base lg:text-lg text-white font-bold m-0 uppercase'>All Time Wins : </span>
                                    <span className='text-[12px] md:text-base lg:text-lg text-[#c92b2a] font-bold'>44.4.4</span>
                                </div>
                                <div className='w-full flex flex-row justify-end gap-3'>
                                    <span className='text-[12px] md:text-base lg:text-lg text-white m-0'>LIVE PLAYER COUNT: </span>
                                    <span className='text-[12px] md:text-base lg:text-lg text-[#5352e7] font-bold'>{context?.onlineUserCount || 0}</span>
                                </div>
                                <div className='pt-1 flex flex-row items-center gap-[5px] justify-end'>
                                    {context?.gameResults.map((result, index) => {
                                        return <img key={'result' + index} className='w-[15%]' src={result === 1 ? up : down} alt="up" />
                                    })}
                                </div>
                            </div>
                        </div>
                        <div className="blcok sm:hidden flex font-bold flex-row px-[5%] md:px-[15%] items-end justify-between w-full">
                            <div className='text-sm text-nowrap md:text-lg lg:text-xl text-[#127ff3]'>{context?.copsUsers.length} Player</div>
                            <div className='flex flex-row gap-6'>
                                <p className='pb-1 text-base md:text-xl lg:text-3xl text-[#127ff3]'>{fcustomCurrency(context?.totalAmounts.totalCopsAmount || 0)}</p>
                                <p className='pb-1 text-base md:text-xl lg:text-3xl text-[#f60911]'>{fcustomCurrency(context?.totalAmounts.totalGangAmount || 0)}</p>
                            </div>
                            <p className='text-sm text-nowrap md:text-lg lg:text-xl text-[#d8401e]'>{context?.gangUsers.length} Player</p>
                        </div>
                    </div>
                </div>
            </div>
            <div className={`${!userHidden ? 'flex' : 'hidden'} w-full flex-row gap-[15%] px-5 py-2`}>
                <div className='w-full grid grid-cols-9 gap-[2px]'>
                    {
                        context?.copsUsers.map((item, index: number) => (
                            <div key={`betted-user-gang-${index}`} className={`bet-icon uppercase flex flelx-row justify-center items-center h-[16px] xs:h-[19px] text-white bg-[#0000d8] shadow shadow-[#0000d8] mr-[1px] mt-[1px]`}>
                                {item.userName.slice(0, 1)}
                            </div>
                        ))
                    }
                </div>
                <div className='w-full grid grid-cols-9 gap-[2px]'>
                    {
                        context?.gangUsers.map((item, index: number) => (
                            <div key={`betted-user-cops-${index}`} className={`bet-icon uppercase flex flelx-row justify-center items-center xs:h-[19px] text-white bg-[#ed0000] shadow shadow-[#ed0000] mr-[1px] mt-[1px]`}>
                                {item.userName.slice(0, 1)}
                            </div>
                        ))
                    }
                </div>
            </div>
            <div className='bet_btn_container'>
                <div className='w-full flex justify-center'>
                    <img src={copButton} onClick={() => placeBet(true)} className="betBtn" alt="cop button" />
                </div>
                <button onClick={() => setUserHidden(!userHidden)} className={`border border-white rounded-[5px] w-10 h-5 flex items-center justify-center text-white text-2xl font-bold z-10 px-4 pb-2`}>{userHidden ? '+' : '-'}</button>
                <div className='w-full flex justify-center'>
                    <img src={gangButton} onClick={() => placeBet(false)} className="betBtn" alt="gang button" />
                </div>
            </div>
            <div className='amount_btn'>
                <div className="grid grid-cols-7 w-[95%]">
                    {
                        betAmount.map((i) => (
                            <div key={i} className="p-1 hover:scale-110">
                                <button onClick={() => setSelectedBetAmount(i)} className={`bet-amount-btn ${selectedBetAmount === i ? 'bg-[#80ff00] text-white' : 'text-[#7fb326] bg-[#000100]'} `}>
                                    <span className='text-base'></span>{i}
                                </button>
                            </div>
                        ))
                    }
                </div>
            </div>
            <AuthModal openModal={context?.openModal || false} toggleModal={toggleModal} />
            {context?.betResult.visible && <div className='fixed top-0 left-0 right-0 bottom-0 flex items-center justify-center'>
                <img src={context?.betResult.winner === 1 ? copsWinPng : gangWinPng} className='w-[425px] absolute top-0 left-1/2 z-20 transform -translate-x-1/2' alt="gangWinPng" />
            </div>}
        </div >
    )
}