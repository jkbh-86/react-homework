import { useState } from "react";
import Snackbar from '@mui/material/Snackbar';
import Slide from '@mui/material/Slide';
import type { TransitionProps } from "@mui/material/transitions";
import RegistrationModal from "./RegistrationModal";
import type { LotteryRegistration } from "../../types";

interface Props {
    isOpen: boolean,
    onClose: () => void;
}

function RegistrationComponent ({isOpen, onClose}: Props) {
    const [notification, setNotification] = useState<{
        open: boolean,
        message: string,
        duration: number,
        Transition: React.ComponentType<
            TransitionProps & {
                children: React.ReactElement<any, any>;
            }
        >;
    }>({
        open: false,
        message: '',
        duration: 2000,
        Transition: Slide,
    });
    
    const lotteriesRegisteredText = 'Registered to lotteries';

    const CloseRegistrationModal = (registrations: LotteryRegistration[]) => {
        console.log("Closing modal after registering for lotteries", registrations);
        ShowNotification(lotteriesRegisteredText);
        onClose();
    }

    const ShowNotification = (text: string) => {
        setNotification({
            ...notification,
            open: true,
            message: text,
        });
    }

    const CloseNotification = () => {
        setNotification({
            ...notification,
            open: false,
        });
    }

    return (
        <>
            <RegistrationModal
                open={isOpen}
                onClose={CloseRegistrationModal} />
            <Snackbar
                open={notification.open}
                autoHideDuration={notification.duration}
                onClose={CloseNotification}
                slots={{ transition: notification.Transition }}
                message={notification.message}/>
        </>
    );
}

export default RegistrationComponent;