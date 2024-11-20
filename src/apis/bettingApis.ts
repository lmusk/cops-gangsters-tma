import axios from "axios";

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL || 'https://stage.blad.cash/api'
});

export const getTimeData = async () => {
    try {
        const response = await api.post('betting/get_betting_time');
        return { status: true, data: response.data };
    } catch (error: any) {
        return { status: false, message: error.response.data.msg };
    }
}

export const getLeaderBoardList = async () => {
    try {
        const response = await api.get('betting/get_leaderboard');
        return { status: true, data: response.data };
    } catch (error: any) {
        return { status: false, message: error.response.data.msg };
    }
}

export const getUserInfoByTG = async (username: string) => {
    try {
        const response = await api.post('auth/get-userinfo-tg', { username });
        return { status: true, data: response.data };
    } catch (error: any) {
        console.log(error)
        return { status: false, message: error.response.data.msg }
    }
}

export const register = async (userName: string, phone_num?: string, email?: string) => {
    try {
        const response = await api.post('auth/register-tg', { username: userName, phone_num, email });
        return { status: true, data: response.data };
    } catch (error: any) {
        return { status: false, message: error.response.data.msg };
    }
}

export const updateProfileAPI = async (username: string, facebook: string, instagram: string, twitter: string, phone_num?: string, email?: string,) => {
    try {
        const response = await api.post('auth/update-profile', {
            username,
            phone_num,
            email,
            facebook,
            instagram,
            twitter
        });
        return { status: true, data: response.data };
    } catch (error: any) {
        return { status: false, message: error.response.data.message };
    }
}

export const getBalances = async (wallet_address: string) => {
    try {
        const response = await api.post('betting/get-balance', { wallet_address });
        return { status: true, data: response.data };
    } catch (error) {
        return { status: false, message: 'Something went wrong' };
    }
}