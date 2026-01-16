import { Box, Typography } from '@mui/material';

const Header = () => {
  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: '#fefeff93',
        borderRadius: 'calc(var(--s) * 50px)',
        padding: 'calc(var(--s) * 12px) calc(var(--s) * 20px)',
        margin: 'calc(var(--s) * 30px)',
        gap: 'calc(var(--s) * 10px)',
      }}>
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          minWidth: 'calc(var(--s) * 170px)',
          justifyContent: 'space-between',
          backgroundImage: 'url(/assets/images/lbBtn.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          borderRadius: 'calc(var(--s) * 50px)',
          padding: 'calc(var(--s) * 5px) calc(var(--s) * 10px) calc(var(--s) * 5px) calc(var(--s) * 20px)',
          flexShrink: 0,
        }}>
        <Typography
          sx={{
            fontFamily: '"Bebas Neue"',
            fontSize: 'calc(var(--s) * 20px)',
            color: '#004FA3',
            fontWeight: 400,
            letterSpacing: 'calc(var(--s) * 0.5px)',
          }}>
          LEADERBOARD
        </Typography>
        <Box
          sx={{
            backgroundColor: '#FFFFFF',
            borderRadius: '50%',
            width: 'calc(var(--s) * 32px)',
            height: 'calc(var(--s) * 32px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
          <Typography
            sx={{
              fontFamily: '"Bebas Neue"',
              fontSize: 'calc(var(--s) * 18px)',
              color: '#004FA3',
              fontWeight: 400,
            }}>
            10
          </Typography>
        </Box>
      </Box>

      <Box sx={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
        <Box
          sx={{
            backgroundColor: '#FFFFFF',
            borderRadius: '50%',
            width: 'calc(var(--s) * 40px)',
            height: 'calc(var(--s) * 40px)',
          }}
        />
        <Box
          sx={{
            backgroundColor: '#FFFFFF',
            borderRadius: '50%',
            width: 'calc(var(--s) * 40px)',
            height: 'calc(var(--s) * 40px)',
          }}
        />
      </Box>
    </Box>
  );
};

export default Header;
