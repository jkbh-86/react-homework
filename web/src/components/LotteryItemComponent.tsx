import { useContext,useState, useEffect } from 'react';
import { CardActionArea, Typography } from '@mui/material';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';

import type { Lottery } from '../../types';
import { useLotteryContext } from '../context/LotteryContext';

interface Props {
    lottery: Lottery,
}

function LotteryItemComponent ({lottery}: Props) {
    const selectionContext = useLotteryContext();
    const [disabled, setDisabled] = useState(false);

    useEffect(() => {        
        if (lottery.status === 'finished') {
            setDisabled(true);
        }
    }, []);

    const OnLotteryClicked = () => {
        if (!disabled) {
            selectionContext.toggleSelection(lottery.id!);
        }
    }

    return (
        <Box textAlign={'left'}>
            <Card
                variant="outlined"
                sx={{
                    ...(selectionContext.selectedIds.has(lottery.id!) && {
                        border: '2px solid #42a5f5'
                    }),
                    ...(disabled && {
                        color: 'rgba(0, 0, 0, 0.26)',
                    })
                }}
            >
                <CardActionArea disabled={disabled} onClick={OnLotteryClicked}>
                    <CardContent>
                        <Typography variant="h6" sx={{ fontWeight: 'bold' }}>{lottery.name}</Typography>
                        <Typography variant="subtitle2">{lottery.prize}</Typography>
                        <Typography variant="subtitle2">{lottery.id}</Typography>
                    </CardContent>
                </CardActionArea>
            </Card>
        </Box>
    )
}

export default LotteryItemComponent;