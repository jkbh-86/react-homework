import { Grid } from '@mui/material';
import type { Lottery } from '../../types';
import LotteryItemComponent from './LotteryItemComponent'

interface Props {
    lotteries: Lottery[],
}

function LotteryListComponent ({lotteries}: Props) {
    return (
        <>
            <Grid
                container
                spacing={4}
                sx={{
                    justifyContent: "center",
                    alignItems: "center",
                }}>
            {
                lotteries.map(lottery => (
                    <Grid key={lottery.id}>
                        <LotteryItemComponent 
                            lottery={lottery} />
                    </Grid>
                ))
            }
            </Grid>
        </>
    )
}

export default LotteryListComponent;