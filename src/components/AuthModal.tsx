import { Dialog, DialogBackdrop, DialogPanel, DialogTitle } from '@headlessui/react';
import { useState, useContext, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Toastify from './toastify';
import PhoneInput from 'react-phone-number-input'
import 'react-phone-number-input/style.css'

import TelegramFolowPng from "../assets/image/FollowTelegram.png";
import TwitterFolowPng from "../assets/image/FollowX.png";
import DonePng from "../assets/image/DonePlaceholder.png";
import PlayNowPng from "../assets/image/PlaynowButton.png";
import { GameContext } from '../context/gameContext';
import { register } from '../apis/bettingApis';
import "./modal.css";
import ChipPng from "../assets/image/chip.png";
import CopyToClipboard from 'react-copy-to-clipboard';

export const AuthModal = ({ openModal, toggleModal }: { openModal: boolean, toggleModal: () => void }) => {
    const navigate = useNavigate();
    const [copyState, setCopyState] = useState<boolean>(false);
    const { toastify } = Toastify();
    const context = useContext(GameContext);
    const [phoneNumber, setPhoneNumber] = useState<string>("");
    const [email, setEmail] = useState<string>("");
    const [copyText, setCopyText] = useState<string>('');

    const onRegister = async () => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (context?.userName === '') return toastify("error", "UserName is required!");
        if (email !== '' && !emailRegex.test(email)) return toastify("error", "Invalid Email!");
        try {
            const response = await register(context?.userName || '', phoneNumber, email);
            if (response.status) {
                context?.setWalletAddress(response.data.wallet_address);
                context?.setAuthorized(true);
                context?.setOpenModal(false);
                toastify("success", response.data.message);
            } else {
                toastify("error", response.data.msg);
            }
        } catch (error: any) {
            console.log(error);
            toastify("error", error.response.data.msg);
        }
    }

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

    const onPlayNowBtn = () => {
        toggleModal();
        navigate('/');
    }

    return (
        <Dialog open={openModal} onClose={toggleModal} className="relative z-10">
            <DialogBackdrop
                transition
                className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity data-[closed]:opacity-0 data-[enter]:duration-300 data-[leave]:duration-200 data-[enter]:ease-out data-[leave]:ease-in"
            />
            <div className="fixed inset-0 z-10 w-screen overflow-y-auto ">
                <div className="flex min-h-full items-center md:items-center justify-center p-4 text-center sm:items-center sm:p-0">
                    <DialogPanel
                        transition
                        className="relative transform overflow-hidden rounded-lg text-left shadow-xl transition-all dialog-bg data-[closed]:translate-y-4 data-[closed]:opacity-0 data-[enter]:duration-300 data-[leave]:duration-200 data-[enter]:ease-out data-[leave]:ease-in sm:my-8 sm:w-full sm:max-w-lg data-[closed]:sm:translate-y-0 data-[closed]:sm:scale-95"
                    >
                        {/* <Link to="/" className="absolute w-9 h-9 bg-[#ff5050] font-bold text-white rounded-full text-2xl justify-center items-center flex right-0 top-9 pb-[6px]">×</Link> */}
                        <div className="bg-transparent px-4 pb-4 pt-5 sm:p-6 sm:pb-4">
                            <div className="sm:flex sm:items-start w-full">
                                <div className="mt-3 text-center sm:ml-4 sm:mt-0 sm:text-left w-full">
                                    <DialogTitle as="h3" className="text-white text-base font-semibold leading-6">
                                        <div className='text-xl font-bold text-center mb-4'>Earn free BLAD Tokens by:</div>
                                        <div className='flex gap-1 items-center justify-between'>
                                            <div className='flex'>
                                                <img src={ChipPng} alt='chip' className='w-5 h-5' /> 500 tokens - Follow BLAD X account.
                                            </div>
                                            {context?.airdropInfo.twitterFollow ?
                                                <div><img className='w-20 min-w-20' src={DonePng} alt='done' /></div> :
                                                <a href='https://x.com/BLADonsolana' target='_blank' onClick={toggleModal} ><img className='w-20 min-w-20' src={TwitterFolowPng} alt='twitter' /></a>
                                            }
                                        </div>
                                        <div className='flex gap-1 items-center justify-between'>
                                            <div className='flex'>
                                                <img src={ChipPng} alt='chip' className='w-5 h-5' /> 500 tokens - Play for the first time
                                            </div>
                                            {context?.airdropInfo.firstBet ?
                                                <div><img className='w-20 min-w-20' src={DonePng} alt='done' /></div> :
                                                <div onClick={onPlayNowBtn}><img className='w-20 min-w-20' src={PlayNowPng} alt='play now' /></div>
                                            }
                                        </div>
                                        <div className='flex gap-1 items-center justify-between'>
                                            <div className='flex'>
                                                <img src={ChipPng} alt='chip' className='w-5 h-5' /> 500 tokens - Join BLAD's Telegram Channel
                                            </div>
                                            {context?.airdropInfo.telegramFollow ?
                                                <div><img className='w-20 min-w-20' src={DonePng} alt='done' /></div> :
                                                <a href='https://t.me/bladthecryptothug' target='_blank' onClick={toggleModal}><img className='w-20 min-w-20' src={TelegramFolowPng} alt='telegram' /></a>
                                            }
                                        </div>
                                        <div className='flex gap-1 items-center justify-between'>
                                            <div className='flex'>
                                                <img src={ChipPng} alt='chip' className='w-5 h-5' /> 5000 tokens - Play 1000 Times
                                            </div>
                                            {context?.airdropInfo.manyBet ?
                                                <div><img className='w-20 min-w-20' src={DonePng} alt='done' /></div> :
                                                <div onClick={onPlayNowBtn}><img className='w-20 min-w-20' src={PlayNowPng} alt='play now' /></div>
                                            }
                                        </div>
                                    </DialogTitle>
                                    <div className='flex flex-col gap-3 mt-5 w-full'>
                                        <div className='w-full text-start'>
                                            <label className='text-white text-lg'>Username:</label>
                                            <input readOnly className='text-white border-none w-full p-1 rounded-lg bg-[#ff5050] text-center' type='text' value={context?.userName} />
                                        </div>
                                        <div className='w-full text-start'>
                                            <label className='text-white text-lg'>Wallet Address:</label>
                                            <CopyToClipboard text={context?.walletAddress || ''} onCopy={() => setCopyState(true)}>
                                                <input readOnly className='text-white border-none w-full p-1 rounded-lg bg-[#ff5050] text-center' type='text' value={copyText} />
                                            </CopyToClipboard>
                                        </div>
                                        <div>
                                            <div className='flex justify-between items-end'>
                                                <label className='text-white text-lg'>Email:</label>
                                                <label className='text-white text-xs'>Optional</label>
                                            </div>
                                            <input className='text-white border-none w-full p-1 rounded-lg bg-[#ff5050] text-center'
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
                                onClick={onRegister}
                                className="save-btn"
                            >
                            </button>
                        </div>
                    </DialogPanel>
                </div>
            </div>
        </Dialog>
    )
}