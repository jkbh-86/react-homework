import { Modal, Box } from "@mui/material";
import type { Lottery, LotteryRegistration } from '../../types';
import RegistrationForm from "./RegistrationForm";

interface Props {
    open: boolean;
    onClose: (lotteries: LotteryRegistration[] | null) => void;
}

function RegistrationModal({ open, onClose }: Props) {
    const OnRegistration = (registrations: LotteryRegistration[]) => {
        console.log('Registered for lotteries: ', registrations);
        onClose(registrations);
    };

    return (
        <Modal open={open} onClose={onClose}>
            <Box className="AddLotteryModal">
                <RegistrationForm onRegistration={OnRegistration}/>
            </Box>
        </Modal>
    );
}

export default RegistrationModal;