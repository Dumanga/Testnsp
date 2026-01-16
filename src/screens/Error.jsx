import { Box, Typography, Button } from '@mui/material';

const Error = () => {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: '0 calc(var(--s) * 30px)',
        flex: 1,
        marginTop: 'calc(var(--s) * 200px)',
      }}>
      {/* Error Card */}
      <Box
        sx={{
          background: 'linear-gradient(180deg, #ffd500ff 0%, #FAA91A 50%, #FAA51A 100%)',
          borderRadius: 'calc(var(--s) * 30px)',
          width: '95%',
          maxWidth: 'calc(var(--s) * 400px)',
          overflow: 'hidden',
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
          padding: '0',
          marginBottom: 'calc(var(--s) * 25px)',
        }}>
        {/* Error Title */}
        <Box
          sx={{
            backgroundColor: '#004FA3',
            borderRadius: 'calc(var(--s) * 30px) calc(var(--s) * 30px) 0 0',
            padding: 'calc(var(--s) * 12px) calc(var(--s) * 20px)',
            marginBottom: 'calc(var(--s) * 20px)',
          }}>
          <Typography
            sx={{
              fontFamily: '"Bebas Neue"',
              fontWeight: '400',
              fontSize: 'calc(var(--s) * 32px)',
              color: '#FED928',
              letterSpacing: 'calc(var(--s) * 2px)',
              textAlign: 'center',
            }}>
            ERROR
          </Typography>
        </Box>

        {/* Content Container */}
        <Box
          sx={{
            padding: '0 calc(var(--s) * 30px) calc(var(--s) * 30px)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
          }}>
          {/* Warning Icon */}
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'center',
              marginBottom: 'calc(var(--s) * 15px)',
            }}>
          <Box
            component="img"
            src="/assets/images/error.png"
            alt="Error"
            sx={{
              width: 'calc(var(--s) * 80px)',
              height: 'calc(var(--s) * 80px)',
            }}
          />
        </Box>

        {/* Error Message */}
        <Typography
          sx={{
            fontFamily: 'Arial, sans-serif',
            fontSize: 'calc(var(--s) * 14px)',
            color: '#D32F2F',
            lineHeight: '1.5',
            textAlign: 'center',
            marginBottom: 'calc(var(--s) * 25px)',
          }}>
          Error message error message error message error
        </Typography>

        {/* OK Button */}
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'center',
          }}>
          <Button
            sx={{
              background: 'linear-gradient(180deg, #E53935 0%, #C62828 100%)',
              borderRadius: 'calc(var(--s) * 50px)',
              padding: 'calc(var(--s) * 8px) calc(var(--s) * 50px)',
              minWidth: 'calc(var(--s) * 120px)',
              boxShadow: '0 calc(var(--s) * 4px) calc(var(--s) * 8px) rgba(0,0,0,0.2)',
              '&:hover': {
                background: 'linear-gradient(180deg, #C62828 0%, #B71C1C 100%)',
              },
            }}>
            <Typography
              sx={{
                fontFamily: '"Bebas Neue"',
                fontSize: 'calc(var(--s) * 28px)',
                color: '#FFFFFF',
                letterSpacing: 'calc(var(--s) * 2px)',
                fontWeight: '400',
              }}>
              OK
            </Typography>
          </Button>
        </Box>
      </Box>
    </Box>
  </Box>
  );
};

export default Error;