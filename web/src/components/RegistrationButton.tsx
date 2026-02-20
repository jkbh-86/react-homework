import Fab from '@mui/material/Fab';
import { Typography } from '@mui/material';
import { useLotteryContext } from '../context/LotteryContext';

interface Props {
  onClick: (e: any) => void;
}

function RegistrationButton({ onClick}: Props) {
  const selectionContext = useLotteryContext(); 
  
  return (
    <Fab disabled={selectionContext.selectedIds.size === 0} variant="extended" onClick={e => onClick(e)}>        
      <Typography variant="button" sx={{fontWeight:'bold'}}>Register</Typography>
    </Fab>
  )
}

export default RegistrationButton;