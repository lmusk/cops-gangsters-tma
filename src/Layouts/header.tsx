import { useLocation } from 'react-router-dom';
import { Link } from 'react-router-dom';

import '../styles/layouts.css'
import FacebookPng from "../assets/image/links/Facebook.png";
import InstagramPng from "../assets/image/links/Instagram.png";
import TwitterPng from "../assets/image/links/twitter.png";
import TelegramPng from "../assets/image/links/telegram.png";
import { Wallet } from './wallet';

export default function Header() {
    const location = useLocation();
    const isHome = (location.pathname === '/');

    return (
        <div className="w-full px-2 md:px-[2vw] py-5 flex flex-col md:flex-row justify-between items-center relative gap-5">
            <div className='flex w-full justify-between'>
                <div className='w-[140px] sm:w-[200px] md:w-[240px] lg:w-[336px] h-[45px] sm:h-[65px] md:h-[85px] bg-[#D9D9D9] flex items-center justify-center text-3xl'>Logo</div>
                {!isHome && <Wallet />}
            </div>
            <div className='flex gap-6 items-center w-full md:w-auto justify-between'>
                <Link to='/'><img src={FacebookPng} alt="facebook" className='w-7 md:w-full' /></Link>
                <Link to='/'><img src={InstagramPng} alt="instagram " className='w-7 md:w-full' /></Link>
                <Link to='/'><img src={TwitterPng} alt="twitter " className='w-7 md:w-full' /></Link>
                <Link to='/'><img src={TelegramPng} alt="telegram " className='w-7 md:w-full' /></Link>
            </div>
        </div>
    )
}