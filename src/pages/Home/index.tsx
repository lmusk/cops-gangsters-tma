import { useState, useContext } from "react";
import { Link } from "react-router-dom";

import './index.css';
import PlayBtnPng from "../../assets/image/play.png";
import { CustomBtn } from "./custombtn";
import { GameContext } from "../../context/gameContext";
import { AuthModal } from "../../components/AuthModal";

export default function Home() {
    const context = useContext(GameContext);
    const toggleModal = () => {
        context?.setOpenModal(!context.openModal);
    };

    const Sliders = [
        <div className="slider">Sliding img</div>,
        <div className="slider">Sliding img</div>,
        <div className="slider">Sliding img</div>,
        <div className="slider">Sliding img</div>,
        <div className="slider">Sliding img</div>,
        <div className="slider">Sliding img</div>,
        <div className="slider">Sliding img</div>,
        <div className="slider">Sliding img</div>,
        <div className="slider">Sliding img</div>,
        <div className="slider">Sliding img</div>,
    ]

    return (
        <div className="w-full flex flex-col text-center gap-9">
            <h1 className="text-5xl lg:text-6xl xl:text-8xl font-bold text-white">Cops vs. Gangsters</h1>
            <h5 className="text-xl md:text-2xl lg:text-3xl font-bold text-white">Win $CVGAME token in a fun way!</h5>
            <div className="w-full flex justify-center">
                <Link to='/trade' className="flex justify-center items-center bg-[#D9D9D9] rounded-xl w-[261px] h-[74px] text-3xl"><img src={PlayBtnPng} width={40} alt="play"></img>Play now</Link>
            </div>
            <div className="flex flex-col w-full justify-center">
                <h6 className="text-white text-lg sm:text-xl md:text-3xl">Benefit 1: Winnings are transferred directly to your wallet</h6>
                <h6 className="text-white text-lg sm:text-xl md:text-3xl">Benefit 2</h6>
                <h6 className="text-white text-lg sm:text-xl md:text-3xl">Benefit 3</h6>
            </div>
            <div className="w-full overflow-hidden">
                <div className="flex flex-col xl:flex-row gap-6 justify-center items-center">
                    <div className="flex flex-col sm:flex-row gap-6">
                        <CustomBtn value="Safety Feature 1" />
                        <CustomBtn value="Safety Feature 2" />
                    </div>
                    <div className="flex flex-col sm:flex-row gap-6 ">
                        <CustomBtn value="Safety Feature 3" />
                        <CustomBtn value="Safety Feature 4" />
                    </div>
                </div>
            </div>
            <div className="w-full overflow-hidden">
                <div className="flex gap-10 w-[calc(180px*20)] md:w-[calc(326px*20)] animate-infinite-left-slider">
                    {Sliders.map((slider: any, index: number) => (
                        <div key={index}>
                            {slider}
                        </div>
                    ))}
                    {Sliders.map((slider: any, index: number) => (
                        <div key={index}>
                            {slider}
                        </div>
                    ))}
                </div>
            </div>
            <div className="w-full overflow-hidden">
                <div className="flex gap-10 w-[calc(180px*20)] md:w-[calc(326px*20)] animate-infinite-right-slider">
                    {Sliders.map((slider: any, index: number) => (
                        <div key={index}>
                            {slider}
                        </div>
                    ))}
                    {Sliders.map((slider: any, index: number) => (
                        <div key={index}>
                            {slider}
                        </div>
                    ))}
                </div>
            </div>
            <AuthModal openModal={context?.openModal || false} toggleModal={toggleModal} />
        </div>
    )
}