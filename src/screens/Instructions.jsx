import { Box, Typography } from '@mui/material';

import ActionButton from '../components/common/ActionButton';

const Instructions = () => {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: '0 calc(var(--s) * 30px)',
        flex: 1,
        marginTop: 'calc(var(--s) * 60px)',
      }}>
      {/* Instructions Card */}
      <Box
        sx={{
          background: 'linear-gradient(180deg, #FED928 0%, #FAA91A 50%, #FAA51A 100%)',
          borderRadius: 'calc(var(--s) * 30px)',
          width: '95%',
          minHeight: { xs: 'calc(var(--s) * 400px)', sm: 'calc(var(--s) * 500px)' },
          maxWidth: 'calc(var(--s) * 400px)',
          overflow: 'hidden',
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
          paddingBottom: 'calc(var(--s) * 20px)',
          marginBottom: 'calc(var(--s) * 25px)',
        }}>
        {/* Logo Image - attached to top-left corner */}
        <Box
          component="img"
          src="/assets/images/homeLogo.png"
          alt="P&S Logo"
          sx={{
            width: '30%',
            height: 'auto',
            display: 'block',
            margin: 0,
            alignSelf: 'flex-start',
          }}
        />
        {/* Centered Content Container */}
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            padding: '0px calc(var(--s) * 20px)',
            flex: 1,
          }}>
          {/* Instructions Title */}
          <Typography
            sx={{
              fontFamily: '"Bebas Neue"',
              fontWeight: '400',
              fontSize: { xs: 'calc(var(--s) * 32px)', sm: 'calc(var(--s) * 38px)' },
              color: '#004FA3',
              letterSpacing: 'calc(var(--s) * 1px)',
              marginBottom: 'calc(var(--s) * 15px)',
              textAlign: 'center',
            }}>
            INSTRUCTIONS
          </Typography>
          {/* Instructions Text */}
          <Typography
            sx={{
              fontFamily: 'Arial, sans-serif',
              fontSize: { xs: 'calc(var(--s) * 14px)', sm: 'calc(var(--s) * 15px)' },
              color: '#004FA3',
              lineHeight: '1.6',
              textAlign: 'center',
              marginBottom: 'calc(var(--s) * 30px)',
            }}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
            enim ad minim veniam, quis nostrud exercitation ullamco laboris
            nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in
            reprehenderit in voluptate velit esse cillum dolore eu fugiat
            nulla pariatur. Excepteur sint occaecat cupidatat non proident,
            sunt in culpa qui officia deserunt mollit anim id est laborum
          </Typography>
        </Box>
      </Box>
      <ActionButton textSx={{ letterSpacing: 'calc(var(--s) * 10px)' }}>
        PLAY
      </ActionButton>
    </Box>
  );
};

export default Instructions;
