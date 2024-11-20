import { toast } from "react-toastify";
import NotificationSound from "../assets/sounds/Notification.mp3";
import useSound from 'use-sound';

const Toastify = () => {
    const [playNotification] = useSound(NotificationSound);

    const toastify = (type: 'success' | 'error' | 'info', message: string) => {
        switch (type) {
            case 'success':
                playNotification();
                toast.success(message);
                break;
            case 'error':
                playNotification();
                toast.error(message);
                break;
            case 'info':
                playNotification();
                toast.info(message);
            default:
                playNotification();
                toast(message);
        }
    };

    return { toastify };
}

export default Toastify;