import { useEffect, useState, useContext } from 'react'
import useSound from 'use-sound';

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
import { fcustomCurrency, unitConverter } from "../../utils/format-number";
import ChipPng from "../../assets/image/chip.png"
import BetSound from "../../assets/sounds/Bet.mp3";
import DoubleSound from "../../assets/sounds/double.mp3";
import ButtonSound from "../../assets/sounds/button.wav";
import GrandWinSound from "../../assets/sounds/GrandWin.mp3";
import GunShotSound from "../../assets/sounds/gunshot.mp3";
import "./index.css";
import Toastify from '../../components/toastify';

export default function Trade() {
    const [PlayBet] = useSound(BetSound);
    const [PlayGrandWin] = useSound(GrandWinSound);
    const [PlayGunShot] = useSound(GunShotSound);
    const [PlayDouble] = useSound(DoubleSound);
    const [PlayButton] = useSound(ButtonSound);
    const context = useContext(GameContext);
    const { toastify } = Toastify();
    const [userHidden, setUserHidden] = useState<boolean>(false);
    const [betAmount, setBetAmount] = useState(10000);
    const [copsPercent, setCopsPercent] = useState(0);
    const [gangPercent, setGangPercent] = useState(0);
    const toggleModal = () => {
        context?.setOpenModal(!context.openModal);
    };
    useEffect(() => {
        if (context?.userName) {
            socket.emit('join_bet_room', { user_name: context?.userName });
        }
    }, [context?.userName]);

    useEffect(() => {
        if (context?.gunShotSound) {
            PlayGunShot();
            setTimeout(() => {
                context?.setGunShotSound(false);
            }, 5000);
        }
    }, [context?.gunShotSound])

    useEffect(() => {
        if (context?.grandWin) {
            PlayGrandWin();
            setTimeout(() => {
                context?.setGrandWin(false);
            }, 5000);
        }
    }, [context?.grandWin])

    useEffect(() => {
        //{context?.totalAmounts && context?.totalAmounts.totalGangAmount ? (context?.totalAmounts.totalBetAmount / context?.totalAmounts.totalGangAmount * 95).toFixed(0) : 0}
        if (context?.totalAmounts) {
            if (context.totalAmounts.totalCopsAmount) {
                if (context.totalAmounts.totalGangAmount) {
                    setCopsPercent(Number((context.totalAmounts.totalBetAmount / context?.totalAmounts.totalCopsAmount * 95).toFixed(0)));
                } else {
                    setCopsPercent(100);
                }
            } else {
                setCopsPercent(0);
            }

            if (context.totalAmounts.totalGangAmount) {
                if (context.totalAmounts.totalCopsAmount) {
                    setGangPercent(Number((context.totalAmounts.totalBetAmount / context?.totalAmounts.totalGangAmount * 95).toFixed(0)));
                } else {
                    setGangPercent(100);
                }
            } else {
                setGangPercent(0);
            }
        }
    }, [context?.totalAmounts])

    useEffect((() => {
        setTimeout(() => {
            context?.setBetResult({
                ...context?.betResult,
                visible: false
            });
            context?.setUserBetState({
                betted: false,
                bettedAmount: 0,
                betType: true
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
                    bet_amount: betAmount
                });
                socket.on("betted", (data => {
                    PlayBet();
                    context.setUserBetState({
                        betted: true,
                        bettedAmount: data.bet_amount,
                        betType: data.choice,
                    })
                }))
            }
        } else {
            context?.setOpenModal(true);
        }
    };

    const undeBtnHandle = () => {
        PlayButton();
        if (betAmount / 2 < 2000) {
            setBetAmount(2000);
        } else {
            setBetAmount(betAmount / 2);
        }
    }

    const multiBtnHandle = () => {
        PlayDouble();
        setBetAmount(betAmount * 2);
    }

    const plusBtnHandle = () => {
        PlayButton();
        setBetAmount(betAmount + 1000);
    }

    const minusBtnHandle = () => {
        PlayButton();
        if (betAmount - 1000 < 2000) {
            setBetAmount(2000);
        } else {
            setBetAmount(betAmount - 1000);
        }
    }

    const onChangeBetAmount = (value: string) => {
        value = value.trim().toLowerCase();

        const match = value.match(/^(\d+(?:\.\d+)?)([kmb]?)$/);
        if (!match) {
            toastify("error", "Invalid input");
            return;
        }
        let num = parseFloat(match[1]);
        const suffix = match[2];

        switch (suffix) {
            case 'k':
                return setBetAmount(num * 1000);
            case 'm':
                return setBetAmount(num * 1000000);
            case 'b':
                return setBetAmount(num * 1000000000);
            default:
                return setBetAmount(num);
        }

    }

    const onBlurBetAmount = () => {
        if (betAmount < 2000) {
            setBetAmount(2000)
        }
    }

    return (
        <div className='w-full flex flex-col justify-center items-center h-[90vh]'>
            <div className='game-container'>
                <div className={`${context?.timeController.canBet ? 'game-box' : 'game-box-5'}`}>
                </div>
                <div className='game-box-border'>
                    <div className='game-box-header'>
                        <p className='text-[yellow] font-bold text-3xl sm:text-5xl pt-3'>{copsPercent}%</p>
                        <div className='timer'>
                            <Timer />
                        </div>
                        <p className='text-[yellow] font-bold text-3xl sm:text-5xl pt-3'>{gangPercent}%</p>
                    </div>
                    <div className='game-box-result'>
                        {context?.bigWinner.userName !== "" && context?.bigWinner.amount !== 0 &&
                            <div className='game-box-winner'>
                                {context?.bigWinner.userName} just won <b>{fcustomCurrency(context?.bigWinner.amount || 0)} BLAD TOKENS</b>, CONGRATULATION!
                            </div>
                        }
                        <div className='place_bet'>Place your bets..</div>
                        <div className='flex flex-row items-end px-2 gap-2 justify-between'>
                            <div className='relative flex flex-row justify-center w-[40%] md:w-[35%] text-center font-bold pt-[36px] px-2 z-0'>
                                <img src={jackportBoard} className='absolute bottom-0 left-0 z-10' alt="jackportBoard" />
                                <p className='text-white text-lg z-10 pb-[9%] flex justify-center items-center gap-1'><img src={ChipPng} className='w-4 h-4' />{unitConverter(context?.jackpot || 0)}</p>
                            </div>
                            <div className='w-[60%] md:w-[65%] h-full flex flex-col md:gap-1 lg:gap-2 justify-start items-end'>
                                <div className='w-[130px] flex flex-col justify-end live-players items-end'>
                                    <span className='text-[12px] text-white m-0 font-bold'>LIVE PLAYER </span>
                                    <span className='text-[12px] text-white font-bold'>COUNT:<span className='text-[#5352e7]'>{context?.onlineUserCount || 0}</span></span>
                                </div>
                                <div className='pt-1 flex flex-row items-center gap-[5px] justify-end w-full h-full'>
                                    {context?.gameResults.map((result, index) => {
                                        return <img key={'result' + index} className='w-[15%]' src={result === 1 ? up : down} alt="up" />
                                    })}
                                </div>
                            </div>
                        </div>
                        <div className="blcok sm:hidden flex font-bold flex-row px-[5%] md:px-[15%] items-end justify-between w-full">
                            <div className='text-sm text-nowrap md:text-lg lg:text-xl text-[#127ff3]'>{context?.copsUsers.length} Player</div>
                            <div className='flex flex-row gap-6'>
                                <div className='flex flex-col items-center justify-center'>
                                    <p className='pb-1 text-base md:text-xl lg:text-3xl text-[#127ff3] flex items-center gap-1 cops-bet-btn-blur'><img src={ChipPng} className='w-3 h-3' />{unitConverter(context?.totalAmounts.totalCopsAmount || 0)}</p>
                                    <p className='text-zinc-400 text-[8px]'>Cops Pot</p>
                                </div>
                                <div className='flex flex-col items-center justify-center'>
                                    <p className='pb-1 text-base md:text-xl lg:text-3xl text-[#f60911] flex items-center gap-1 gang-bet-btn-blur'>{unitConverter(context?.totalAmounts.totalGangAmount || 0)} <img src={ChipPng} className='w-3 h-3' /></p>
                                    <p className='text-zinc-400 text-[8px]'>Gang Pot</p>
                                </div>
                            </div>
                            <p className='text-sm text-nowrap md:text-lg lg:text-xl text-[#d8401e]'>{context?.gangUsers.length} Player</p>
                        </div>
                    </div>
                </div>
            </div>
            <div className={`${!userHidden ? 'flex' : 'hidden'} w-full flex-row gap-[15%] px-4 py-2`}>
                <div className='w-full grid grid-cols-9'>
                    {
                        context?.copsUsers.map((item, index: number) => (
                            <>
                                {item.userAvatar ? <img src={item.userAvatar} className='bet-icon' alt="userAvatar h-[16px]" /> :
                                    <div key={`betted-user-gang-${index}`} className={`bet-icon uppercase flex flelx-row justify-center items-center h-[16px] xs:h-[19px] text-white bg-[#0000d8] shadow shadow-[#0000d8] mr-[1px] mt-[1px]`}>
                                        {item.userName.slice(0, 1)}
                                    </div>
                                }
                            </>
                        ))
                    }
                </div>
                <div className='w-full grid grid-cols-9'>
                    {
                        context?.gangUsers.map((item, index: number) => (
                            <>
                                {item.userAvatar ? <img src={item.userAvatar} className='bet-icon' alt="userAvatar h-[16px]" /> :
                                    <div key={`betted-user-cops-${index}`} className={`bet-icon uppercase flex flelx-row justify-center items-center xs:h-[19px] text-white bg-[#ed0000] shadow shadow-[#ed0000] mr-[1px] mt-[1px]`}>
                                        {item.userName.slice(0, 1)}
                                    </div>
                                }
                            </>
                        ))
                    }
                </div>
            </div>
            <div className='bet_btn_container'>
                <div className='w-full flex flex-col items-center justify-center cops-bet-btn-blur'>
                    <img src={copButton} onClick={() => placeBet(true)} className="betBtn" alt="cop button" />
                    {context?.userBetState.betted && context?.userBetState.betType && <p className='text-white text-[9px]'>Your current bet:{unitConverter(context?.userBetState.bettedAmount)}</p>}
                </div>
                <button className={`border border-white rounded-[5px] w-10 h-5 flex items-center justify-center text-white text-2xl font-bold z-10 px-4 pb-2`}>{userHidden ? '+' : '-'}</button>
                <div className='w-full flex flex-col items-center justify-center gang-bet-btn-blur'>
                    <img src={gangButton} onClick={() => placeBet(false)} className="betBtn" alt="gang button" />
                    {context?.userBetState.betted && !context?.userBetState.betType && <p className='text-white text-[9px]'>Your current bet:{unitConverter(context?.userBetState.bettedAmount)}</p>}
                </div>
            </div>
            <p className='text-white text-[9px]'>Choose and place your bet</p>
            <div className='flex justify-center items-center gap-3 w-full'>
                <button className='undo-btn w-[50px] h-[30px]' onClick={undeBtnHandle}></button>
                <div className='bet-main flex max-w-[50%] justify-between border border-[#4eff00] rounded-lg relative'>
                    <img src={ChipPng} alt='chip' className='absolute top-1/2 transform -translate-y-1/2 left-[28%] w-4 h-4' />
                    <button className='bg-[#4eff00] h-full w-8 text-black font-bold rounded-md' onClick={minusBtnHandle}>-</button>
                    <input
                        type='text'
                        className='bg-transparent focus:outline-none text-[#4eff00] font-bold w-full text-center'
                        value={unitConverter(betAmount)}
                        onChange={(e) => onChangeBetAmount(e.target.value)}
                        onBlur={onBlurBetAmount}
                    />
                    <button className='bg-[#4eff00] h-full w-8 text-black font-bold rounded-md' onClick={plusBtnHandle}>+</button>
                </div>
                <button className='multiply-btn w-[50px] h-[30px]' onClick={multiBtnHandle}></button>
            </div>
            <div className='flex text-white justify-around w-full mt-2'>
                <button className='border border-[#4eff00] w-14 rounded-md' onClick={() => { PlayButton(); setBetAmount(10000); }}>10K</button>
                <button className='border border-[#4eff00] w-14 rounded-md' onClick={() => { PlayButton(); setBetAmount(50000); }}>50K</button>
                <button className='border border-[#4eff00] w-14 rounded-md' onClick={() => { PlayButton(); setBetAmount(100000); }}>100k</button>
                <button className='border border-[#4eff00] w-14 rounded-md' onClick={() => { PlayButton(); setBetAmount(1000000); }}>1M</button>
            </div>
            {/* <p className='text-white text-[9px] font-bold'>{unitConverter(betAmount)} BLAD Chips = ${(betAmount / 2000).toFixed(2)}</p> */}
            <AuthModal openModal={context?.openModal || false} toggleModal={toggleModal} />
            {context?.betResult.visible && <div className='fixed top-0 left-0 right-0 bottom-0 flex items-center justify-center'>
                <div className='fixed top-0 left-0 w-screen h-screen'>
                    <img src={context?.betResult.winner === 1 ? copsWinPng : gangWinPng} className='w-[425px] absolute top-0 left-1/2 z-20 transform -translate-x-1/2' alt="gangWinPng" />
                    {context?.userBetState.betted && <div className='absolute top-[411px] left-1/2 text-white'>{context?.userBetState.betType === (context?.betResult.winner === 1) ? "Congratulation! You won" : 'Sorry, You lose, try again!'}</div>}
                </div>
            </div>}
        </div >
    )
}