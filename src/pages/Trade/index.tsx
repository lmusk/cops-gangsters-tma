import { useEffect, useState, useContext } from 'react'

import { GameContext } from '../../context/gameContext';
import { socket } from '../../context/gameContext';
import { getTimeData } from '../../apis/bettingApis';
import Timer from './Timer';
import { AuthModal } from '../../components/AuthModal';
import CountUp from 'react-countup';

export default function Trade() {
    const context = useContext(GameContext);
    const [userHidden, setUserHidden] = useState<boolean>(false);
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

    const formatValue = (value: number) => value.toFixed(2);

    return (
        <div>
            <div className="flex flex-col relative w-[100vw] sm:w-[96vw] max-h-[87vh] sm:h-[85vh] px-[2vw] justify-between">
                <div className="sm:absolute flex flex-col gap-5 top-0 left-1/2 sm:-translate-x-1/2 w-full sm:ml-[2vw] sm:w-[52%] h-[80%] xl:h-[80%] 2xl:h-[80%]">
                    <div className="grid grid-cols-2 bg-[#F5F5F5]">
                        <div className="p-3 text-[#f7c365] ">
                            <p className='text-[#b9b9b9] font-bold'>Your Investment</p>
                            <p className='font-bold text-xl md:text-3xl'><span className='text-xl font-bold'>$</span>{selectedBetAmount}</p>
                            <p className='text-[#b4b4b4] font-bold'>Potential Return</p>
                            <p className='font-bold text-xl md:text-3xl'><span className='text-xl font-bold'>$</span>{!context?.totalAmounts || context.totalAmounts.totalCopsAmount === 0 ? 0 : (context.totalAmounts.totalBetAmount * 95 / 100 / context.totalAmounts.totalCopsAmount * selectedBetAmount).toFixed(2)}</p>
                        </div>
                        <div className='absolute top-[50px] md:top-[10px] z-10 bg-[#8f8f8f85] rounded-full left-1/2 -translate-x-1/2'>
                            <Timer />
                        </div>
                        <div className="p-3 text-[#f7c365] text-right">
                            <p className='text-[#b9b9b9] font-bold'>Your Investment</p>
                            <p className='font-bold text-xl md:text-3xl'><span className='text-xl font-bold'>$</span>{selectedBetAmount}</p>
                            <p className='text-[#b4b4b4] font-bold'>Potential Return</p>
                            <p className='font-bold text-xl md:text-3xl'><span className='text-xl font-bold'>$</span>{!context?.totalAmounts || context.totalAmounts.totalGangAmount === 0 ? 0 : (context.totalAmounts.totalBetAmount * 95 / 100 / context.totalAmounts.totalGangAmount * selectedBetAmount).toFixed(2)}</p>
                        </div>
                    </div>
                    <div className='relative h-[40vh] sm:h-full bg-[#F5F5F5]'>

                    </div>
                </div>
                <div className="relative sm:absolute flex flex-row top-1 sm:top-0 justify-center space-x-0 sm:space-x-[54%] w-full sm:h-full">
                    <div className="w-[50%] sm:w-[23%] h-18 sm:bg-[#D9D9D9] relative">
                        <div className="pr-7 pl-2 md:p-2 w-full h-full">
                            <div className="flex flex-col w-full h-full rounded-2xl">
                                <div className="w-full p-1 ">
                                    <p className="text-black text-center hidden sm:block sm:text-xl md:text-2xl lg:text-3xl font-bold">COPS</p>
                                    <div className="flex flex-row-reverse md:flex-row justify-between">
                                        <div className="">
                                            <p className='hidden md:block'>Total Stake</p>
                                            <p className="text-black text-xl sm:text-[2.5vw] font-bold"><span className="text-sm sm:text-4xl mr-1 font-bold">$</span>{context?.totalAmounts.totalCopsAmount}</p>
                                        </div>
                                        <div className="text-black text-end pr-3 items-center flex flex-row md:flex-col gap-2 md:gap-0">
                                            <p className='font-bold'>players</p>
                                            <p className="text-lg sm:text-2xl font-bold">{context?.copsUsers.length}</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="w-full h-full sm:h-[88%] relative pb-16 sm:pb-28 md:border-black md:border-t">
                                    <div className={`flex flex-wrap w-full md:h-auto max-h-full overflow-x-hidden overflow-y-auto ${userHidden ? 'h-0' : 'h-[80px]'}`}>
                                        {
                                            context?.copsUsers.map((user: BettedUserProps, index: number) => (
                                                <div key={index + 'time'} className="flex flex-col w-[16.66%] sm:w-[33.3%] gap-2 p-2 items-center text-center ">
                                                    <div className="bet-icon bg-[#2F40F7]">
                                                        {user.userName.slice(0, 1)}
                                                    </div>
                                                    <p className="font-bold hidden sm:block text-2xl">${user.betAmount}</p>
                                                </div>
                                            ))
                                        }
                                    </div>
                                    <button onClick={() => placeBet(true)} className="absolute bottom-3 z-10 w-full md:w-[80%] left-1/2 -translate-x-1/2 bg-[blue] border-b-[15px] border-[#19196452] px-6 py-3 sm:px-7 sm:py-5 text-white text-[15px] xl:text-5xl md:text-2xl rounded-3xl ">
                                        COPS
                                    </button>
                                </div>
                            </div>
                        </div>
                        {
                            context?.betResult?.visible && (
                                <div className='absolute -top-12 sm:top-0 right-0 left-0 bottom-0 flex flex-row justify-center items-center sm:bg-[#00000033]'>
                                    <p className='pulsate text-center font-bold text-4xl text-[blue]'>
                                        {context?.betResult?.winner === 1 ? "Winner" : "Loser"}<br />
                                        <div>
                                            <label className='font-bold text-lg'>$</label>
                                            {
                                                context.betResult.winner === 1 ?
                                                    <CountUp
                                                        start={context?.betResult.totalCopsAmount}
                                                        end={Number((context?.betResult.totalBetAmount * 0.95).toFixed(2))}
                                                        duration={2}
                                                        delay={1}
                                                        decimals={2}
                                                    /> :
                                                    <CountUp
                                                        start={context?.betResult.totalCopsAmount}
                                                        end={0}
                                                        duration={2}
                                                        delay={1}
                                                        decimals={2}
                                                    />
                                            }
                                        </div>
                                    </p>
                                </div>
                            )
                        }
                    </div>
                    <button onClick={() => setUserHidden(!userHidden)} className={`sm:hidden border border-black w-10 h-6 absolute ${userHidden ? 'top-[20%]' : 'top-[40%]'} left-1/2 transform -translate-x-1/2 -translate-y-1/2 flex items-center justify-center text-2xl font-bold z-10`}>{userHidden ? '+' : '--'}</button>
                    <div className="w-[50%] sm:w-[23%] h-18 sm:bg-[#D9D9D9] relative">
                        <div className="pl-7 pr-2 md:p-2 w-full h-full">
                            <div className="flex flex-col w-full h-full rounded-2xl">
                                <div className="w-full">
                                    <p className="text-black text-center hidden sm:block sm:text-xl md:text-2xl lg:text-3xl font-bold">Gansters</p>
                                    <div className="flex md:flex-row justify-between">
                                        <div className="">
                                            <p className='hidden md:block'>Total Stake</p>
                                            <p className="text-black text-xl sm:text-[3vw] font-bold"><span className="text-sm sm:text-4xl mr-1 font-bold">$</span>{context?.totalAmounts.totalGangAmount}</p>
                                        </div>
                                        <div className="text-black text-end pr-3 items-center flex md:flex-col gap-2 md:gap-0 justify-center flex-row-reverse">
                                            <p className='font-bold'>players</p>
                                            <p className="text-lg sm:text-2xl font-bold">{context?.gangUsers.length}</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="w-full h-full sm:h-[88%] relative pb-16 sm:pb-28 md:border-black md:border-t">
                                    <div className={`flex flex-wrap w-full md:h-auto max-h-full overflow-x-hidden overflow-y-auto ${userHidden ? 'h-0' : 'h-[80px]'}`}>
                                        {
                                            context?.gangUsers.map((user, index: number) => (
                                                <div key={index + 'player'} className="flex flex-col w-[16.66%] sm:w-[33.3%] gap-2 p-2 items-center text-center ">
                                                    <div className="bet-icon bg-[#F76E2F]">
                                                        {user.userName.slice(0, 1)}
                                                    </div>
                                                    <p className=" font-bold hidden sm:block text-2xl">${user.betAmount}</p>
                                                </div>
                                            ))
                                        }
                                    </div>

                                    <button onClick={() => placeBet(false)} className="absolute bottom-3 w-full z-10 md:w-[80%] left-1/2 -translate-x-1/2 bg-[#bd2d2d] border-b-[15px] border-[#642727] px-6 py-3 sm:px-7 sm:py-5 text-white text-[15px] xl:text-5xl md:text-2xl rounded-3xl ">
                                        Gangster
                                    </button>
                                </div>
                            </div>
                        </div>
                        {
                            context?.betResult?.visible && (
                                <div className='absolute -top-12 sm:top-0 right-0 left-0 bottom-0 flex flex-row justify-center items-center sm:bg-[#00000033]'>
                                    <p className='pulsate text-center font-bold text-4xl text-[red]'>
                                        {context?.betResult?.winner === 0 ? "Winner" : "Loser"}<br />
                                        <div>
                                            <label className='font-bold text-lg'>$</label>
                                            {
                                                context.betResult.winner === 0 ?
                                                    <CountUp
                                                        start={context?.betResult.totalGangAmount}
                                                        end={Number((context?.betResult.totalBetAmount * 0.95).toFixed(2))}
                                                        duration={2}
                                                        delay={1}
                                                        decimals={2}
                                                    /> :
                                                    <CountUp
                                                        start={context?.betResult.totalGangAmount}
                                                        end={0}
                                                        duration={2}
                                                        delay={1}
                                                        decimals={2}
                                                    />
                                            }
                                        </div>
                                    </p>
                                </div>
                            )
                        }
                    </div>
                </div>
                <div className='h-[10%] md:h-full flex items-end sm:items-center'>
                    <div className="sm:absolute bottom-0 left-1/2 sm:-translate-x-1/2 w-full sm:ml-[2vw] sm:w-[52%] flex flex-col items-center bg-[#F5F5F5] gap-5 md:pt-6 px-2">
                        <div className='text-3xl font-bold hidden md:block'>Bet Size</div>
                        <div className="grid grid-cols-7 w-full">
                            {
                                [1, 3, 5, 7, 10, 15, 25].map((i) => (
                                    <div key={i} className="p-1 hover:scale-110">
                                        <button onClick={() => setSelectedBetAmount(i)} className={`bet-amount-btn ${selectedBetAmount === i ? 'bg-[#7fb326] text-white' : 'text-[#7fb326]'} `}>
                                            <span className='text-base'>$</span>{i}
                                        </button>
                                    </div>
                                ))
                            }

                        </div>
                    </div>
                </div>
            </div>
            <AuthModal openModal={context?.openModal || false} toggleModal={toggleModal} />
        </div>
    )
}