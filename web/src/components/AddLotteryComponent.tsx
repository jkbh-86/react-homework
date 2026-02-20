import { useState } from "react";
import Snackbar from '@mui/material/Snackbar';
import Slide from '@mui/material/Slide';
import type { TransitionProps } from "@mui/material/transitions";

import AddLotteryModal from './AddLotteryModal'
import { isLottery } from '../util/guards';
import '../styles/Notification.css'

interface Props {
    isOpen: boolean,
    onLotteryAdded: () => void,    
    onClose: () => void;
}

function AddLotteryComponent ({isOpen, onLotteryAdded, onClose}: Props) {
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
    
    const lotteryAddedText = 'New lottery created';    

    const CloseAddLotteryModal = (e: any) => {
        if (isLottery(e)) {
            console.log("Closing modal after lottery added", e);
            ShowNotification(`${lotteryAddedText}: ${e.name}`);
            onLotteryAdded();
        } else {
            console.log("Closing add lottery modal", e);
        }
        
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
            <AddLotteryModal
                open={isOpen}
                onClose={CloseAddLotteryModal}/>
            <Snackbar
                open={notification.open}
                autoHideDuration={notification.duration}
                onClose={CloseNotification}
                slots={{ transition: notification.Transition }}
                message={notification.message}/>
        </>
    );
}

export default AddLotteryComponent;