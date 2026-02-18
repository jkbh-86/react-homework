import { Modal, Box } from "@mui/material";
import '../styles/AddLotteryModal.css';
import AddLotteryForm from './AddLotteryForm';
import type { Lottery } from '../../types';

interface Props {
    open: boolean;
    onClose: (lottery: Lottery | null) => void;
}

function AddLotteryModal({ open, onClose }: Props) {
    const OnLotteryAdded = (lottery: Lottery) => {
        console.log('Lottery added to backend: ', lottery);
        onClose(lottery);
    };

    return (
        <Modal open={open} onClose={onClose}>
            <Box className="AddLotteryModal">
                <AddLotteryForm useFormikForm={true} onAdd={OnLotteryAdded}/>
            </Box>
        </Modal>
    );
}

export default AddLotteryModal;