import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import Toastify from "../../components/toastify";
import loadingGif from "../../assets/gif/loading.gif";
import LeaderBoardPng from "../../assets/image/LeaderboardsLogo.png";
import "./index.css";
import First from "../../assets/image/1.png";
import Second from "../../assets/image/2.png";
import Third from "../../assets/image/3.png";
import TopPlayers from "../../assets/image/top7players.png";
import { getLeaderBoardList } from "../../apis/bettingApis";
import { unitConverter } from "../../utils/format-number";
import ChipPng from "../../assets/image/chip.png";

export default function LeaderBoard() {
    const { toastify } = Toastify();
    const [leaderBoardList, setLeaderBoardList] = useState<any>([]);
    const [loading, setLoading] = useState<boolean>(false);

    useEffect(() => {
        getLeaderBard();
    }, []);

    const getLeaderBard = async () => {
        setLoading(true);
        const response = await getLeaderBoardList();
        if (response.status) {

            setLeaderBoardList(response.data.result);
        } else {
            toastify("error", response.message);
        }
        setLoading(false);
    }
    return (
        <>
            <div className="w-full h-fit flex flex-col items-center justify-start">
                <p className="text-slate-300 leading-6">Top earners will be automatically rewarded</p>
                <p className="text-slate-300 leading-6">portions of the jackpot announced every</p>
                <p className="text-slate-300 leading-3 font-bold">month on our socials.</p>
                <p className="text-slate-300 leading-4 mt-3">Keep Playing to be on the TOP!</p>
                {loading ? <img width={80} src={loadingGif} alt="loading" className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2" /> :

                    <div className="leaderboard-bg  pt-[75px] flex flex-col items-center w-full relative">
                        <Link to="/" className="absolute w-9 h-9 bg-[#ff5050] font-bold text-white rounded-full text-2xl justify-center items-center flex right-0 top-7 pb-[6px]">×</Link>
                        <div className="relative w-full">
                            <div className="absolute w-full">
                                <img src="../../assets/image/Top1.png" alt="" className="w-full" />
                            </div>
                        </div>

                        <div className="top-first w-[95%] h-[15vw] max-h-[40px] flex flex-row items-center px-[10%] pb-[1%]">
                            {leaderBoardList.length > 0 && <>
                                <div className="flex h-full items-center justify-start gap-[10px] w-[60%]">
                                    <img className="w-[4vw] h-[4vw] max-w-[17px] max-h-[17px]" src={First} alt="first" />
                                    {leaderBoardList[0]?.avatarUrl ?
                                        <img alt="user" src={leaderBoardList[0]?.avatarUrl} className="rounded-full w-[5vw] h-[5vw]  max-w-[23px] max-h-[23px] sm:text-[19px] text-[3vw] bg-black text-white flex justify-center items-center " /> :
                                        <div className="rounded-full w-[5vw] h-[5vw]  max-w-[23px] max-h-[23px] sm:text-[19px] text-[3vw] bg-black text-white flex justify-center items-center ">{leaderBoardList[0].user_name.slice(0, 1)}</div>
                                    }
                                    <p className="text-white font-bold text-[3vw] sm:text-[19px]">{leaderBoardList[0].user_name}</p>
                                </div>
                                <div className="flex h-full items-center gap-1 justify-start w-[40%]">
                                    <img src={ChipPng} alt="chip" className="rounded-full w-[5vw] h-[5vw] max-w-[23px] max-h-[23px]"></img>
                                    <p className="text-white font-bold text-[3vw] sm:text-[19px]">{unitConverter(leaderBoardList[0].won_amount)}</p>
                                </div>
                            </>}
                        </div>
                        <div className="top-second w-[95%] h-[15vw] max-h-[40px] flex flex-row items-center px-[10%] pb-[1%]">
                            {leaderBoardList && leaderBoardList.length > 1 && <>
                                <div className="flex h-full items-center justify-start gap-[10px] w-[60%]">
                                    <img className="w-[4vw] h-[4vw] max-w-[17px] max-h-[17px]" src={Second} alt="first" />
                                    {leaderBoardList[1]?.avatarUrl ?
                                        <img alt="user" src={leaderBoardList[1]?.avatarUrl} className="rounded-full w-[5vw] h-[5vw]  max-w-[23px] max-h-[23px] sm:text-[19px] text-[3vw] bg-black text-white flex justify-center items-center " /> :
                                        <div className="rounded-full w-[5vw] h-[5vw]  max-w-[23px] max-h-[23px] sm:text-[19px] text-[3vw] bg-black text-white flex justify-center items-center ">{leaderBoardList[1].user_name.slice(0, 1)}</div>
                                    }
                                    <p className="text-white font-bold text-[3vw] sm:text-[19px]">{leaderBoardList[1].user_name}</p>
                                </div>
                                <div className="flex h-full items-center gap-1 justify-start w-[40%]">
                                    <img src={ChipPng} alt="chip" className="rounded-full w-[5vw] h-[5vw] max-w-[23px] max-h-[23px]"></img>
                                    <p className="text-white font-bold text-[3vw] sm:text-[19px]">{unitConverter(leaderBoardList[1].won_amount)}</p>
                                </div>
                            </>}
                        </div>
                        <div className="top-third w-[95%] h-[15vw] max-h-[40px] flex flex-row items-center px-[10%] pb-[1%]">
                            {leaderBoardList.length > 1 && <>
                                <div className="flex h-full items-center justify-start gap-[10px] w-[60%]">
                                    <img className="w-[4vw] h-[4vw] max-w-[17px] max-h-[17px]" src={Third} alt="first" />
                                    {leaderBoardList[2]?.avatarUrl ?
                                        <img alt="user" src={leaderBoardList[2]?.avatarUrl} className="rounded-full w-[5vw] h-[5vw]  max-w-[23px] max-h-[23px] sm:text-[19px] text-[3vw] bg-black text-white flex justify-center items-center " /> :
                                        <div className="rounded-full w-[5vw] h-[5vw]  max-w-[23px] max-h-[23px] sm:text-[19px] text-[3vw] bg-black text-white flex justify-center items-center ">{leaderBoardList[2].user_name.slice(0, 1)}</div>
                                    }
                                    <p className="text-white font-bold text-[3vw] sm:text-[19px]">{leaderBoardList[2].user_name}</p>
                                </div>
                                <div className="flex h-full items-center gap-1 justify-start w-[40%]">
                                    <img src={ChipPng} alt="chip" className="rounded-full w-[5vw] h-[5vw] max-w-[23px] max-h-[23px]"></img>
                                    <p className="text-white font-bold text-[3vw] sm:text-[19px]">{unitConverter(leaderBoardList[2].won_amount)}</p>
                                </div>
                            </>}
                        </div>
                        <div className="w-[94%] px-[4%] h-[50vh] overflow-auto">
                            <div className="w-full relative">
                                <div className="absolute w-full h-fit">
                                    <img src={TopPlayers} alt="" className="w-full" />
                                </div>
                            </div>
                            <div className="user-list w-full flex flex-col relative z-30 h-[50vh] overflow-auto">
                                {leaderBoardList && leaderBoardList.slice(3).map((user: any, index: number) => (
                                    <div key={'leaderboard' + index} className="flex flex-row items-center px-[6.5%] w-full h-[8.6vw] max-h-[40.8px] text-white">
                                        <div className="flex h-full items-center justify-start gap-[10px] w-[60%]">
                                            <div className="w-[4vw] h-[4vw] max-w-[17px] max-h-[17px]" />
                                            {user?.avatarUrl ?
                                                <img alt="user" src={user?.avatarUrl} className="rounded-full w-[5vw] h-[5vw]  max-w-[23px] max-h-[23px] sm:text-[19px] text-[3vw] bg-black text-white flex justify-center items-center " /> :
                                                <div className="rounded-full w-[5vw] h-[5vw]  max-w-[23px] max-h-[23px] sm:text-[19px] text-[3vw] bg-black text-white flex justify-center items-center ">{user.user_name.slice(0, 1)}</div>
                                            }
                                            <p className="text-white font-bold text-[3vw] sm:text-[19px]">{user.user_name}</p>
                                        </div>
                                        <div className="flex h-full items-center gap-1 justify-start w-[40%]">
                                            <img src={ChipPng} alt="chip" className="rounded-full w-[5vw] h-[5vw] max-w-[23px] max-h-[23px]"></img>
                                            <p className="text-white font-bold text-[3vw] sm:text-[19px]">{unitConverter(user.won_amount)}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                    </div>
                }
            </div>
        </>
    )
}