import { useState, useEffect } from "react";
import { getLotteries } from '../service/LotteryService';
import type { Lottery } from '../../types';
import LotteryListComponent from './LotteryListComponent'
import Box from '@mui/material/Box';
import CircularProgress from '@mui/material/CircularProgress';
import Container from '@mui/material/Container';

interface Props {
    refreshCounter: number,
}

function LoadingLotteries () {
    return (
        <Box>
            <CircularProgress />
        </Box>
    )
}

function NoLotteries () {
    return (
        <div>
            <Box>¯\_(⊙︿⊙)_/¯</Box>
            <Box>There are no lotteries currently</Box>
        </div>
    )
}

function DisplayLotteriesComponent ({refreshCounter}: Props) {
    const [isLoading, setIsLoading] = useState(true);
    const [lotteries, setLotteries] = useState<Lottery[]>([]);
    
    useEffect(() => {
        console.log("Select Lottery Component fetching lotteries..")
        const fetchLotteries = async () => {
            setIsLoading(true);
            const {data, error} = await getLotteries();
            if (data) {
                setLotteries(data);
            }
            setIsLoading(false);
        };
        fetchLotteries();
    }, [refreshCounter]);

    return (        
        <Container maxWidth="lg">
        {
            (isLoading) ? 
                <LoadingLotteries></LoadingLotteries> :
            (lotteries.length > 0) ?
                <LotteryListComponent lotteries={lotteries}></LotteryListComponent> :
                <NoLotteries></NoLotteries>
        }
        </Container>
    )
}

export default DisplayLotteriesComponent;
