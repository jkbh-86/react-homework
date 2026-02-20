import { useState } from 'react'
import Box from '@mui/material/Box';
import { Stack, TextField } from '@mui/material';
import './styles/App.css'
import LotteryTitle from './components/LotteryTitle'
import AddLotteryComponent from './components/AddLotteryComponent'
import DisplayLotteriesComponent from './components/DisplayLotteriesComponent'
import AddLotteryButton from './components/AddLotteryButton'
import RegistrationButton from './components/RegistrationButton'
import RegistrationComponent from './components/RegistrationComponent'
import { LotterySelectionProvider } from './context/LotteryContext';

function App() {
    const [refreshCounter, setRefreshCounter] = useState(0);
    const [lotteryModalOpen, setLotteryModalOpen] = useState(false);
    const [registrationModalOpen, setRegistrationModalOpen] = useState(false);
    const OnLotteryAdded = () => {
      console.log("New lottery added - re-fetching lotteries")
      setRefreshCounter(counter => counter + 1);
    };

    const OpenAddLotteryModal = () => {
      console.log("Opening add lottery modal");
      setLotteryModalOpen(true);
    };

    const CloseAddLotteryModal = () => {
      console.log("Closing add lottery modal");
      setLotteryModalOpen(false);
    };

    const OpenRegistrationModal = () => {
      console.log("Opening lottery registration modal");
      setRegistrationModalOpen(true);
    }

    const CloseRegistrationModal = () => {
      console.log("Closing lottery registration modal");
      setRegistrationModalOpen(false);
    };

    return (
    <>
      <LotteryTitle />
      <LotterySelectionProvider>
        <DisplayLotteriesComponent 
          refreshCounter={refreshCounter} />
        <AddLotteryComponent
          isOpen={lotteryModalOpen}
          onLotteryAdded={OnLotteryAdded}
          onClose={CloseAddLotteryModal} />
        <RegistrationComponent 
          isOpen={registrationModalOpen}
          onClose={CloseRegistrationModal}
        />
        <Box sx={{ position: 'fixed', bottom: '2rem', right: '2rem' }}>
          <Stack direction="row" spacing={2}>
            <RegistrationButton onClick={OpenRegistrationModal} />
            <AddLotteryButton onClick={OpenAddLotteryModal} />
          </Stack>
        </Box>        
      </LotterySelectionProvider>
    </>
  )
}

export default App
