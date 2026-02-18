import { useState } from "react";
import { ToastContainer, toast, Flip } from 'react-toastify';
import AddLotteryButton from './AddLotteryButton'
import AddLotteryModal from './AddLotteryModal'
import { isLottery } from '../util/guards';
import '../styles/Notification.css'

/** 
 * Wrapper component to enable triggering modal opening on button click 
 * Using react-toastify for notification component: https://fkhadra.github.io/react-toastify/introduction/#make-it-yours
 */ 
function AddLotteryComponent () {
    const [lotteryModalOpen, setLotteryModalOpen] = useState(false);
    const lotteryAddedText = 'New lottery created';
    const notificationDelay = 3000;

    const OpenAddLotteryModal = (e: any) => {
        console.log("Opening add lottery modal", e);
        setLotteryModalOpen(true);
    }

    const CloseAddLotteryModal = (e: any) => {
        if (isLottery(e)) {
            console.log("Closing modal after lottery added", e);
            ShowNotification(`${lotteryAddedText}: ${e.name}`);
        } else {
            console.log("Closing add lottery modal", e);
        }
        
        setLotteryModalOpen(false);        
    }

    const ShowNotification = (text: string) => {
        toast(text, {
            className: 'Notification'
        });
    }

    return (
        <>
            <AddLotteryButton 
                onClick={OpenAddLotteryModal}/>
            <AddLotteryModal
                open={lotteryModalOpen}
                onClose={CloseAddLotteryModal}/>
            <ToastContainer
                position="bottom-left"
                autoClose={notificationDelay}
                newestOnTop
                closeOnClick
                closeButton={false}                
                rtl={false}
                pauseOnFocusLoss
                theme="dark"
                transition={Flip}
            />
        </>
    );
}

export default AddLotteryComponent;