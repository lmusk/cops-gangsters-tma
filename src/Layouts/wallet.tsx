import { useEffect, useState } from 'react'
import { Dialog, DialogBackdrop, DialogPanel, DialogTitle } from '@headlessui/react';
import { useContext } from "react";
import PhoneInput from 'react-phone-number-input'
import { CopyToClipboard } from 'react-copy-to-clipboard';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';

import { GameContext } from '../context/gameContext';
import { getBalances, updateProfileAPI } from '../apis/bettingApis';

import connectPng from '../assets/image/connect_Wallet.png';
import accountPng from "../assets/image/account.png";
import ChipPng from "../assets/image/chip.png";
import leaderboardPng from "../assets/image/LeaderboardsLogo.png";

export const Wallet = () => {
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
            toast.success(response.data.message);
            toggleModal();
        } else {
            toast.error(response.message);
        }
    }

    return (
        <>
            {context?.walletAddress === "" ?
                <img src={connectPng} alt='connect wallet' className='w-[150px] absolute left-1/2 transform -translate-x-1/2 cursor-pointer' onClick={connectWallet}></img> :
                <div className='flex'>
                    <div className='flex gap-2'>
                        <img src={ChipPng} alt='chip' className='w-5 h-5' />
                        <div>
                            <p className='text-white text-sm'>500</p>
                            <p className='text-slate-400 text-xs'>BLAD Token Balance</p>
                        </div>
                    </div>
                    {context?.avatarUrl ? <img src={context.avatarUrl} alt='avatar' className='w-[40px] h-[40px] cursor-pointer rounded-full' onClick={connectWallet}></img> :
                        <div className='uppercase text-lg rounded-full w-[40px] h-[40px]' onClick={connectWallet}>{context?.userName.slice(0, 1)}</div>}
                </div>
            }
            {/* <img src={context?.walletAddress !== "" ? accountPng : connectPng} className={`${context?.walletAddress !== "" ? 'w-[40px]' : 'w-[150px] absolute left-1/2 transform -translate-x-1/2'} cursor-pointer`} onClick={connectWallet} alt="" /> */}
            {context?.walletAddress !== "" && <Link to="/leader-board"><img src={leaderboardPng} className='absolute w-[180px] left-1/2 top-[-5px] transform -translate-x-1/2 cursor-pointer' alt="leaderboard" /></Link>}
            <Dialog open={openModal} onClose={toggleModal} className="relative z-10">
                <DialogBackdrop transition className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity data-[closed]:opacity-0 data-[enter]:duration-300 data-[leave]:duration-200 data-[enter]:ease-out data-[leave]:ease-in"
                />
                <div className="fixed inset-0 z-10 w-screen overflow-y-auto">
                    <div className="flex min-h-full items-center md:items-center justify-center p-4 text-center sm:items-center sm:p-0">
                        <DialogPanel
                            transition
                            className="relative transform overflow-hidden rounded-lg bg-white text-left shadow-xl transition-all data-[closed]:translate-y-4 data-[closed]:opacity-0 data-[enter]:duration-300 data-[leave]:duration-200 data-[enter]:ease-out data-[leave]:ease-in sm:my-8 sm:w-full sm:max-w-lg data-[closed]:sm:translate-y-0 data-[closed]:sm:scale-95"
                        >
                            <div className="bg-white px-4 pb-4 pt-5 sm:p-6 sm:pb-4">
                                <div className="sm:flex sm:items-start w-full">
                                    <div className="mt-3 text-center sm:ml-4 sm:mt-0 sm:text-left w-full">
                                        <DialogTitle as="h3" className="text-base font-semibold leading-6 text-gray-900">
                                            My Profile
                                        </DialogTitle>
                                        <div className='flex flex-col gap-3 mt-5 w-full'>
                                            <div>
                                                <label>Wallet Address *</label>
                                                <CopyToClipboard text={context?.walletAddress || ''} onCopy={() => setCopyState(true)}>
                                                    <input readOnly className='border border-black w-full p-2 rounded-md text-center' type='text' value={context?.walletAddress} />
                                                </CopyToClipboard>
                                            </div>
                                            <div>
                                                <label>User Name *</label>
                                                <input readOnly className='border border-black w-full p-2 rounded-md text-center' type='text' value={context?.userName} />
                                            </div>
                                            <div>
                                                <label>Email</label>
                                                <input className='border border-black w-full p-2 rounded-md text-center'
                                                    placeholder='Input your Email'
                                                    type='email'
                                                    value={email}
                                                    onChange={(e) => setEmail(e.target.value)}
                                                />
                                            </div>
                                            <div>
                                                <label>Sol Balance</label>
                                                <input className='border border-black w-full p-2 rounded-md text-center'
                                                    placeholder='Input your FaceBook username'
                                                    type='text'
                                                    value={solBalance}
                                                    readOnly
                                                />
                                            </div>
                                            <div>
                                                <label>BLAD Balance</label>
                                                <input className='border border-black w-full p-2 rounded-md text-center'
                                                    placeholder='Input your FaceBook username'
                                                    type='text'
                                                    value={tokenBalance}
                                                    readOnly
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
                                            {/* <div>
                                                <label>FaceBook</label>
                                                <input className='border border-black w-full p-2 rounded-md text-center'
                                                    placeholder='Input your FaceBook username'
                                                    type='text'
                                                    value={faceBook}
                                                    onChange={(e) => setFaceBook(e.target.value)}
                                                />
                                            </div>
                                            <div>
                                                <label>Instagram</label>
                                                <input className='border border-black w-full p-2 rounded-md text-center'
                                                    placeholder='Input your Instagram username'
                                                    type='text'
                                                    value={instagram}
                                                    onChange={(e) => setInstagram(e.target.value)}
                                                />
                                            </div>
                                            <div>
                                                <label>Twitter</label>
                                                <input className='border border-black w-full p-2 rounded-md text-center'
                                                    placeholder='Input your Twitter username'
                                                    type='text'
                                                    value={twitter}
                                                    onChange={(e) => setTwitter(e.target.value)}
                                                />
                                            </div> */}
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="bg-gray-50 px-4 py-3 sm:flex sm:flex-row-reverse sm:px-6">
                                <button
                                    type="button"
                                    data-autofocus
                                    onClick={updateProfile}
                                    className="mt-3 inline-flex w-full justify-center rounded-md bg-green-500  px-3 py-2 text-sm font-semibold text-black shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50 sm:mt-0 sm:w-auto"
                                >
                                    Save
                                </button>
                            </div>
                        </DialogPanel>
                    </div>
                </div>
            </Dialog>
        </>
    )
}