import { useLocation } from 'react-router-dom';
import { Link } from 'react-router-dom';

import '../styles/layouts.css'
import FacebookPng from "../assets/image/links/Facebook.png";
import InstagramPng from "../assets/image/links/Instagram.png";
import TwitterPng from "../assets/image/links/twitter.png";
import TelegramPng from "../assets/image/links/telegram.png";
import bladeLogoPng from "../assets/image/blad_Logo.png";
import settings from "../assets/image/settings.png";
import { Wallet } from './wallet';
import { useState } from 'react';

export default function Header() {
    const location = useLocation();
    const isHome = (location.pathname === '/');
    const [socialVisible, setSocialVisible] = useState<boolean>(false);

    return (
        <div className="w-full px-2 md:px-[2vw] py-3 flex flex-col md:flex-row justify-between items-center relative gap-5 bg-[#1c1c1c]">
            <div className='flex w-full justify-between items-center'>
                <img src={bladeLogoPng} alt="blade logo" className='w-[70px] h-[30px] sm:w-[140px] md:w-[200px] lg:w-[200px] sm:h-[30px] md:h-[60px] flex items-center justify-center text-3xl' />
                {!isHome && <Wallet />}
                <img onClick={e => setSocialVisible(!socialVisible)} src={settings} alt="blade logo" className='block sm:hidden w-[30px] hover:mb-[1px] cursor-pointer' />
                <div className={`${socialVisible ? 'flex' : 'hidden'} social-btns`}>
                    <p onClick={e => setSocialVisible(false)} className='w-5 font-bold cursor-pointer hover:mb-1 fixed top-10 right-10' >X</p>
                    <Link to='/'><img src={FacebookPng} alt="facebook" className='cursor-pointer w-7 md:w-full' /></Link>
                    <Link to='/'><img src={InstagramPng} alt="instagram " className='cursor-pointer w-7 md:w-full' /></Link>
                    <Link to='/'><img src={TwitterPng} alt="twitter " className='cursor-pointer w-7 md:w-full' /></Link>
                    <Link to='/'><img src={TelegramPng} alt="telegram " className='cursor-pointer w-7 md:w-full' /></Link>
                </div>
            </div>
        </div>
    )
}