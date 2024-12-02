type GameContext = {
    walletAddress: string,
    timeController: TimeControllerProps
    copsUsers: BettedUserProps[]
    gangUsers: BettedUserProps[]
    gunShotSound:boolean
    grandWin:boolean
    totalAmounts: TotalAmountsProps
    betResult: BetResultProps
    userName: string
    openModal: boolean
    authorized: boolean
    jackpot: number
    onlineUserCount: number
    gameResults: number[]
    bigWinner: {
        userName: string,
        amount: number
    }
    userBetState: {
        betted: boolean,
        bettedAmount: number,
        betType: boolean
    },
    airdropInfo: AirdropInfoProps
    avatarUrl: string
    setGrandWin: (state: boolean) => void
    setGunShotSound: (state: boolean) => void
    setUserBetState: (value: { betted: boolean, bettedAmount: number, betType: boolean }) => void
    setWalletAddress: (walletAddress: string) => void
    setOpenModal: (state: boolean) => void
    setAuthorized: (value: boolean) => void
    setBetResult: (value: BetResultProps) => void
}

type AuthProviderProps = {
    children: ReactNode;
}

type TimeControllerProps = {
    canBet: boolean,
    duration: number,
    remainingTime: number,
    timer: number
}

type BettedUserProps = {
    betAmount: number,
    userName: string,
    userAvatar?: string
}

type TotalAmountsProps = {
    totalBetAmount: number,
    totalCopsAmount: number,
    totalGangAmount: number
}
type BetResultProps = {
    totalBetAmount: number,
    totalCopsAmount: number,
    totalGangAmount: number,
    visible: boolean,
    winner: 1 | 0
}

type AirdropInfoProps = {
    firstBet: boolean,
    manyBet: boolean,
    telegramFollow: boolean,
    twitterFollow: boolean
}