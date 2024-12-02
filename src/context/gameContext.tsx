import React, { createContext, useState, useEffect } from "react";
import { io } from 'socket.io-client';
import useSound from "use-sound";

import { getUserInfoByTG } from "../apis/bettingApis";
import Toastify from "../components/toastify";
import GrandWinSound from "../assets/sounds/GrandWin.mp3";
import GunShotSound from "../assets/sounds/gunshot.mp3";

const URL = import.meta.env.VITE_WSS_URL;

export const socket = io(URL);

export const GameContext = createContext<GameContext | undefined>(undefined);

let _totalAmounts: any = {};

export const GameProvider: React.FC<AuthProviderProps> = ({ children }) => {
    const [gunShotSound, setGunShotSound] = useState(false);
    const [grandWin, setGrandWin] = useState(false);

    const { toastify } = Toastify();
    const [openModal, setOpenModal] = useState<boolean>(false);
    const [authorized, setAuthorized] = useState(false);
    const [walletAddress, setWalletAddress] = useState<string>("");
    const [userName, setUserName] = useState("");
    const [jackpot, setJackpot] = useState<number>(0);
    const [onlineUserCount, setOnlineUserCount] = useState<number>(0);
    const [avatarUrl, setAvatarUrl] = useState<string>("");
    const [airdropInfo, setAirdropInfo] = useState<AirdropInfoProps>({
        firstBet: false,
        manyBet: false,
        telegramFollow: false,
        twitterFollow: false
    });
    const [userBetState, setUserBetState] = useState<{ betted: boolean, bettedAmount: number, betType: boolean }>({
        betted: false,
        bettedAmount: 0,
        betType: true
    })
    const [timeController, setTimeController] = useState<TimeControllerProps>({
        canBet: true,
        duration: 30,
        remainingTime: 30,
        timer: 0
    });
    const [gameResults, setGameResults] = useState<number[]>([]);
    const [bigWinner, setBigWinner] = useState({
        userName: '',
        amount: 0
    });

    const [gangUsers, setGangUsers] = useState<BettedUserProps[]>([]);
    const [copsUsers, setCopsUsers] = useState<BettedUserProps[]>([]);

    const [betResult, setBetResult] = useState<BetResultProps>({
        totalBetAmount: 0,
        totalCopsAmount: 0,
        totalGangAmount: 0,
        visible: false,
        winner: 0
    })
    const [totalAmounts, setTotalAmounts] = useState<TotalAmountsProps>({
        totalBetAmount: 0,
        totalCopsAmount: 0,
        totalGangAmount: 0
    });

    useEffect(() => {
        if (window.Telegram && window.Telegram.WebApp) {
            const { user }: any = window.Telegram.WebApp.initDataUnsafe;
            if (user) {
                const username = user.username || user.id;
                setAvatarUrl(user.photo_url || '');
                setUserName(String(username));
                getUserInfomation(String(username));
            } else {
                console.error("User information not available");
            }
        }
    }, []);

    useEffect(() => {
        function onConnect() {
            console.log("Server Connected!");
            // setIsConnected(true);
        }

        function onAirdropInfo(data: any) {
            const { bettedNum, telegramFollowed, twitterFollowed } = data;
            setAirdropInfo((prev) => ({
                ...prev,
                firstBet: bettedNum >= 1,
                manyBet: bettedNum >= 1000,
                telegramFollow: telegramFollowed,
                twitterFollow: twitterFollowed
            }))
        }

        function onDisconnect() {
            // setIsConnected(false);
        }

        function betStatus({ data }: any) {
            if (data.can_bet) {
                setTimeController((prev) => ({
                    canBet: true,
                    duration: 30,
                    remainingTime: (30000 - data.flowedTime) / 1000,
                    timer: prev.timer + 1
                }))
            } else {
                setGunShotSound(true);
                setTimeController((prev) => ({
                    canBet: false,
                    duration: 5,
                    remainingTime: (5000 - data.flowedTime) / 1000,
                    timer: prev.timer + 1
                }))
            }
            setJackpot(data.jackpotAmount);
            setOnlineUserCount(data.onlineUsers);
            const _copsUsers: BettedUserProps[] = [];
            const _gangUsers: BettedUserProps[] = [];

            let _totalBetAmount = 0;
            let _totalCopsAmount = 0;
            let _totalGangAmount = 0;

            data.users.map((user: any) => {
                _totalBetAmount += user.bet_amount;
                if (user.choice) {
                    _totalCopsAmount += user.bet_amount;
                    _copsUsers.push({
                        betAmount: user.bet_amount,
                        userName: user.user_name,
                        userAvatar: user.avatar_url
                    })
                } else {
                    _totalGangAmount += user.bet_amount;
                    _gangUsers.push({
                        betAmount: user.bet_amount,
                        userName: user.user_name,
                        userAvatar: user.avatar_url
                    })
                }
            })

            setCopsUsers(() => {
                const updatedUsers = _copsUsers;

                return updatedUsers.length > 18 ? updatedUsers.slice(-18) : updatedUsers;
            });
            setGangUsers(() => {
                const updatedUsers = _gangUsers;
                return updatedUsers.length > 18 ? updatedUsers.slice(-18) : updatedUsers;
            });
            setTotalAmounts({
                totalBetAmount: _totalBetAmount,
                totalCopsAmount: _totalCopsAmount,
                totalGangAmount: _totalGangAmount
            })
        }

        socket.on('connect', onConnect);
        socket.on("airdrop_info", onAirdropInfo);
        socket.on('bet_status', (data) => {
            betStatus({ data });
        });
        socket.on('bet_result', (data) => {
            setGrandWin(true);
            setGameResults((prevResults) => {
                const updatedResults = [...prevResults, data?.winner];

                return updatedResults.length > 6 ? updatedResults.slice(-6) : updatedResults;
            })
            setBetResult({
                ..._totalAmounts,
                visible: true,
                winner: data?.winner
            });
            setBigWinner({
                userName: data?.bigWinUser?.userName || '',
                amount: data?.bigWinUser?.amount || 0
            })
        });
        socket.on('error', (data) => {
            toastify("error", data.message);
        })

        socket.on('disconnect', onDisconnect);

        return () => {
            socket.off('connect', onConnect);
            socket.off('airdrop_info', onAirdropInfo);
            socket.off('bet_status', betStatus);
            socket.off('error', onDisconnect);
            socket.off('disconnect', onDisconnect);
        };
    }, []);

    useEffect(() => {
        _totalAmounts = totalAmounts;
    }, [totalAmounts])

    const getUserInfomation = async (username: string) => {
        const response = await getUserInfoByTG(username);
        if (response.status) {
            setAuthorized(true);
            setOpenModal(false);
            setWalletAddress(response.data.wallet_address);
        } else {
            setAuthorized(false);
            setOpenModal(true);
        }
    }

    return (
        <GameContext.Provider value={{
            walletAddress,
            gunShotSound,
            grandWin,
            userName,
            timeController,
            copsUsers,
            gangUsers,
            totalAmounts,
            betResult,
            openModal,
            authorized,
            jackpot,
            avatarUrl,
            onlineUserCount,
            gameResults,
            bigWinner,
            userBetState,
            airdropInfo,
            setGrandWin,
            setGunShotSound,
            setBetResult,
            setUserBetState,
            setAuthorized,
            setWalletAddress,
            setOpenModal
        }}>
            {children}
        </GameContext.Provider>
    )
}