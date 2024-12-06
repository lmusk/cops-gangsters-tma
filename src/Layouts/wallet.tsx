import { useEffect, useState } from 'react'
import { Dialog, DialogBackdrop, DialogPanel, DialogTitle } from '@headlessui/react';
import { useContext } from "react";
import PhoneInput from 'react-phone-number-input'
import { CopyToClipboard } from 'react-copy-to-clipboard';
import { Link, useNavigate } from 'react-router-dom';
import Toastify from '../components/toastify';

import { GameContext } from '../context/gameContext';
import { getBalances, updateProfileAPI } from '../apis/bettingApis';
import connectPng from '../assets/image/connect_Wallet.png';
import accountPng from "../assets/image/account.png";
import TelegramFolowPng from "../assets/image/FollowTelegram.png";
import TwitterFolowPng from "../assets/image/FollowX.png";
import DonePng from "../assets/image/DonePlaceholder.png";
import PlayNowPng from "../assets/image/PlaynowButton.png";
import ChipPng from "../assets/image/chip.png";
import leaderboardPng from "../assets/image/LeaderboardsLogo.png";
import { unitConverter } from '../utils/format-number';
import "./wallet.css";

import Token_500 from "../assets/image/500tokens.png";
import Token_5000 from "../assets/image/5000tokens.png";

export const Wallet = () => {
    const navigate = useNavigate();
    const { toastify } = Toastify();
    const [openModal, setOpenModal] = useState<boolean>(false);
    const context = useContext(GameContext);
    const [email, setEmail] = useState<string>("");
    const [phoneNumber, setPhoneNumber] = useState<string>("");
    const [faceBook, setFaceBook] = useState<string>("");
    const [twitter, setTwitter] = useState<string>("");
    const [instagram, setInstagram] = useState<string>("");
    const [solBalance, setSolBalance] = useState<number>(0);
    const [tokenBalance, setTokenBalance] = useState<number>(0);

    const [copyText, setCopyText] = useState<string>('');
    const [copyState, setCopyState] = useState<boolean>(false);
    useEffect(() => {
        setCopyText(context?.walletAddress || '');
        if (context?.walletAddress) {
            balances();
        }
    }, [context?.walletAddress]);

    const balances = async () => {
        const response = await getBalances(context?.walletAddress || '');
        if (response.status) {
            setSolBalance(response.data.sol_balance);
            setTokenBalance(response.data.token_balance);
        }
    }

    useEffect(() => {
        balances();
    }, [context?.userBetState])

    useEffect(() => {
        if (copyState) {
            setCopyText('Copied Wallet Address');
            setTimeout(() => {
                setCopyState(false);
            }, 2000);
        } else {
            setCopyText(context?.walletAddress || '');
        }
    }, [copyState])

    const toggleModal = () => setOpenModal(!openModal)

    const connectWallet = async () => {
        if (context?.walletAddress && context?.walletAddress !== "") {
            toggleModal();
        } else {
            context?.setOpenModal(true);
        }
    };

    const updateProfile = async () => {
        const response = await updateProfileAPI(
            context?.userName || '',
            faceBook,
            instagram,
            twitter,
            phoneNumber,
            email
        )
        if (response.status) {
            toastify("success", response.data.message);
            toggleModal();
        } else {
            toastify("error", response.message);
        }
    }

    const onPlayNowBtn = () => {
        toggleModal();
        navigate('/');
    }

    return (
        <>
            {context?.walletAddress === "" ?
                <img src={connectPng} alt='connect wallet' className='w-[150px] absolute left-1/2 transform -translate-x-1/2 cursor-pointer' onClick={connectWallet}></img> :
                <div className='flex gap-2'>
                    <div className='flex gap-1 items-center justify-center'>
                        <img src={ChipPng} alt='chip' className='w-5 h-5' />
                        <p className='text-white text-sm'>{unitConverter(tokenBalance / 10 ** 9) || 0}</p>
                    </div>
                    {context?.avatarUrl ? <img src={context.avatarUrl} alt='avatar' className='w-[40px] h-[40px] cursor-pointer rounded-full' onClick={connectWallet}></img> :
                        <div className='uppercase text-lg rounded-full w-[40px] h-[40px]' onClick={connectWallet}>{context?.userName.slice(0, 1)}</div>}
                </div>
            }
            {/* <img src={context?.walletAddress !== "" ? accountPng : connectPng} className={`${context?.walletAddress !== "" ? 'w-[40px]' : 'w-[150px] absolute left-1/2 transform -translate-x-1/2'} cursor-pointer`} onClick={connectWallet} alt="" /> */}
            {context?.walletAddress !== "" && <Link to="/leader-board"><img src={leaderboardPng} className='absolute w-[180px] left-[45%] top-[-5px] transform -translate-x-1/2 cursor-pointer' alt="leaderboard" /></Link>}
            <Dialog open={openModal} onClose={toggleModal} className="relative z-10">
                <DialogBackdrop transition className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity data-[closed]:opacity-0 data-[enter]:duration-300 data-[leave]:duration-200 data-[enter]:ease-out data-[leave]:ease-in"
                />
                <div className="fixed inset-0 z-10 w-screen overflow-y-auto">
                    <div className="flex min-h-full items-center md:items-center justify-center text-center sm:items-center sm:p-0">
                        <DialogPanel
                            transition
                            className="dialog-bg relative transform overflow-hidden rounded-lg text-left shadow-xl transition-all data-[closed]:translate-y-4 data-[closed]:opacity-0 data-[enter]:duration-300 data-[leave]:duration-200 data-[enter]:ease-out data-[leave]:ease-in sm:my-8 sm:w-full sm:max-w-lg data-[closed]:sm:translate-y-0 data-[closed]:sm:scale-95"
                        >
                            <button onClick={toggleModal} className="absolute w-9 h-9 bg-[#ff5050] font-bold text-white rounded-full text-2xl justify-center items-center flex -right-2 top-0 pb-[6px]">×</button>
                            <div className="bg-transparent px-7 pb-4 pt-14 sm:p-6 sm:pb-4">
                                <div className="sm:flex sm:items-start w-full">
                                    <div className="mt-3 text-center sm:ml-4 sm:mt-0 sm:text-left w-full">
                                        <DialogTitle as="h3" className="text-white text-base font-semibold leading-6">
                                            <div className='text-xl font-bold text-center mb-4'>Earn free BLAD Tokens by:</div>
                                            <div className='earn-bg flex gap-1 flex-col px-2 py-4'>
                                                {/* <div className='flex gap-1 items-center justify-between'>
                                                <div className='flex'>
                                                    <img src={ChipPng} alt='chip' className='w-5 h-5' /> 500 tokens - Follow BLAD X account.
                                                </div>
                                                {context?.airdropInfo.twitterFollow ?
                                                    <div><img className='w-20 min-w-20' src={DonePng} alt='done' /></div> :
                                                    <a href='https://x.com/BLADonsolana' target='_blank' onClick={toggleModal} ><img className='w-20 min-w-20' src={TwitterFolowPng} alt='twitter' /></a>
                                                }
                                            </div> */}
                                                <div className='flex gap-1 items-center justify-between'>
                                                    <div className='flex text-nowrap items-center gap-1 text-xs font-thin'>
                                                        <img src={ChipPng} className='w-5 h-5' /><p className='font-bold'>500 tokens</p> - Play for the first time
                                                    </div>
                                                    {context?.airdropInfo.firstBet ?
                                                        <div><img className='w-16 min-w-16' src={DonePng} alt='done' /></div> :
                                                        <div onClick={onPlayNowBtn}><img className='w-16 min-w-16' src={PlayNowPng} alt='play now' /></div>
                                                    }
                                                </div>
                                                <div className='flex gap-1 items-center justify-between'>
                                                    <div className='flex text-nowrap text-xs font-thin'>
                                                        <img src={Token_500} className='h-5 w-24' /> - Join BLAD's Telegram Channel
                                                    </div>
                                                    {context?.airdropInfo.telegramFollow ?
                                                        <div><img className='w-16 min-w-16' src={DonePng} alt='done' /></div> :
                                                        <a href='https://t.me/bladthecryptothug' target='_blank' onClick={toggleModal}><img className='w-16 min-w-16' src={TelegramFolowPng} alt='telegram' /></a>
                                                    }
                                                </div>
                                                <div className='flex gap-1 items-center justify-between'>
                                                    <div className='flex text-nowrap text-xs font-thin'>
                                                        <img src={Token_5000} className='h-5 w-24' /> - Play 1000 Times
                                                    </div>
                                                    {context?.airdropInfo.manyBet ?
                                                        <div><img className='w-16 min-w-16' src={DonePng} alt='done' /></div> :
                                                        <div onClick={onPlayNowBtn}><img className='w-16 min-w-16' src={PlayNowPng} alt='play now' /></div>
                                                    }
                                                </div>
                                            </div>
                                        </DialogTitle>
                                        <div className='flex flex-col gap-3 mt-5 w-full'>
                                            <div className='w-full text-start'>
                                                <label className='text-white text-lg'>Username:</label>
                                                <input readOnly className='text-white border-none w-full p-1 rounded-lg bg-[#c41919] text-center' type='text' value={context?.userName} />
                                            </div>
                                            <div className='w-full text-start'>
                                                <label className='text-white text-lg'>Wallet Address:</label>
                                                <CopyToClipboard text={context?.walletAddress || ''} onCopy={() => setCopyState(true)}>
                                                    <input readOnly className='text-white border-none w-full p-1 rounded-lg bg-[#c41919] text-center' type='text' value={copyText} />
                                                </CopyToClipboard>
                                            </div>
                                            <div>
                                                <div className='flex justify-between items-end'>
                                                    <label className='text-white text-lg'>Email:</label>
                                                    <label className='text-white text-xs'>Optional</label>
                                                </div>
                                                <input className='text-white border-none w-full p-1 rounded-lg bg-[#c41919] text-center'
                                                    placeholder='Input your Email'
                                                    type='email'
                                                    value={email}
                                                    onChange={(e) => setEmail(e.target.value)}
                                                />
                                            </div>
                                            {/* <div>
                                            <label>Phone Number</label>
                                            <div className='border border-black p-2'>
                                                <PhoneInput
                                                    placeholder="Enter phone number"
                                                    value={phoneNumber}
                                                    onChange={(value) => setPhoneNumber(value || '')} />
                                            </div>
                                        </div> */}
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="save">
                                <button
                                    type="button"
                                    data-autofocus
                                    onClick={updateProfile}
                                    className="save-btn"
                                >
                                </button>
                            </div>
                        </DialogPanel>
                    </div>
                </div>
            </Dialog>
        </>
    )
}