import Box from '@mui/material/Box';
import CasinoIcon from '@mui/icons-material/Casino';
import { Stack, Typography } from "@mui/material";

function LotteryTitle () {
    return (
        <Box sx={{ marginBottom: '3rem' }}
            display="flex"
            justifyContent="center"
        >
            <Stack direction="row" spacing={2} alignItems="center">
                <Typography variant="h3" display={"inline"}>Lotteries</Typography>
                <CasinoIcon fontSize="large" />
            </Stack>                    
        </Box>
    )
}

export default LotteryTitle;