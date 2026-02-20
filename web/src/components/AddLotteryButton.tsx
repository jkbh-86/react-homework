import AddIcon from '@mui/icons-material/Add';
import Box from '@mui/material/Box';
import Fab from '@mui/material/Fab';
import { Typography } from '@mui/material';
interface Props {
  onClick: (e: any) => void;
}

function AddLotteryButton({ onClick}: Props) {
  return (
    <Fab variant="extended" onClick={e => onClick(e)} color="primary">
      <AddIcon sx={{ mr: 1 }} />
      <Typography variant="button" sx={{fontWeight:'bold'}}>Add Lottery</Typography>
    </Fab>
  )
}

export default AddLotteryButton;