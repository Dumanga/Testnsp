import { AccessTime } from '@mui/icons-material';
import { Box, Typography, Button, Radio } from '@mui/material';

const GamePlay = () => {
  const answerOptions = [
    { id: 'A', label: 'OPTION A' },
    { id: 'B', label: 'OPTION B' },
    { id: 'C', label: 'OPTION C' },
    { id: 'D', label: 'OPTION D' },
  ];

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: '0 calc(var(--s) * 30px)',
        flex: 1,
        gap: 'calc(var(--s) * 20px)',
        marginTop: 'calc(var(--s) * 50px)',
      }}>
      {/* Question Card */}
      <Box
        sx={{
          backgroundImage: 'url(/assets/images/gamePlayYellow.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          borderRadius: 'calc(var(--s) * 30px)',
          width: '100%',
          maxWidth: 'calc(var(--s) * 400px)',
          padding: 'calc(var(--s) * 15px) calc(var(--s) * 20px)',
          display: 'flex',
          flexDirection: 'column',
          gap: 'calc(var(--s) * 10px)',
        }}>
        {/* Question Text */}
        <Typography
          sx={{
            fontFamily: '"Bebas Neue"',
            fontSize: 'calc(var(--s) * 20px)',
            color: '#004FA3',
            textAlign: 'center',
            letterSpacing: 'calc(var(--s) * 0.5px)',
            lineHeight: '1.3',
          }}>
          LOREM IPSUM DOLOR SIT AMET, CONSECTETUR ADIPISCING ELIT, SED DO
          EIUSMOD TEMPOR INCIDIDUNT UT LABORE ET DOLORE MAGNA ALIQUA ?
        </Typography>

        {/* 50/50 Button Row */}
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'center',
            marginTop: 'calc(var(--s) * 10px)',
          }}>
          <Button
            sx={{
              backgroundColor: '#004FA3',
              borderRadius: 'calc(var(--s) * 50px)',
              padding: '0px calc(var(--s) * 20px)',
              '&:hover': {
                backgroundColor: '#003D82',
              },
            }}>
            <Typography
              sx={{
                fontFamily: '"Bebas Neue"',
                fontSize: 'calc(var(--s) * 20px)',
                color: '#FFFFFF',
                letterSpacing: 'calc(var(--s) * 1px)',
                fontWeight: '400',
              }}>
              50/50
            </Typography>
          </Button>
        </Box>

        {/* Timer Progress Bar */}
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '100%',
            gap: '0px',
          }}>
          {/* Clock Icon */}
          <Box
            sx={{
              width: 'calc(var(--s) * 50px)',
              height: 'calc(var(--s) * 50px)',
              marginRight: 'calc(var(--s) * -40px)',
              zIndex: 1,
              backgroundColor: '#FFFFFF',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 calc(var(--s) * 2px) calc(var(--s) * 6px) rgba(0,0,0,0.15)',
              flexShrink: 0,
            }}>
            <AccessTime
              sx={{
                fontSize: 'calc(var(--s) * 30px)',
                color: '#004FA3',
              }}
            />
          </Box>

          {/* Progress Bar */}
          <Box
            sx={{
              width: '60%',
              height: 'calc(var(--s) * 30px)',
              border: 'calc(var(--s) * 3px) solid #FFFFFF',
              borderRadius: 'calc(var(--s) * 25px)',
              overflow: 'hidden',
              backgroundColor: 'transparent',
            }}>
            <Box
              sx={{
                width: `70%`,
                height: '100%',
                backgroundColor: '#004FA3',
                transition: 'width 0.1s linear',
              }}
            />
          </Box>
        </Box>
      </Box>

      {/* Helper Text */}
      <Typography
        sx={{
          fontFamily: 'Arial, sans-serif',
          fontSize: 'calc(var(--s) * 10px)',
          color: '#000000',
          textAlign: 'center',
          maxWidth: 'calc(var(--s) * 300px)',
          marginBottom: 'calc(var(--s) * 2px)',
        }}>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
      </Typography>

      {/* Options Container */}
      <Box
        sx={{
          backgroundImage: 'url(/assets/images/gamePlayBlue.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          borderRadius: 'calc(var(--s) * 30px)',
          width: '100%',
          maxWidth: 'calc(var(--s) * 400px)',
          padding: 'calc(var(--s) * 25px) calc(var(--s) * 20px)',
          display: 'flex',
          flexDirection: 'column',
          gap: 'calc(var(--s) * 10px)',
        }}>
        {/* answer options */}
        {answerOptions.map((option) => (
          <Box
            key={option.id}
            sx={{
              background: 'linear-gradient(to bottom, #FFD700, #FFA500)',
              borderRadius: 'calc(var(--s) * 25px)',
              padding: 'calc(var(--s) * 5px) calc(var(--s) * 5px)',
              display: 'flex',
              alignItems: 'center',
              gap: 'calc(var(--s) * 5px)',
            }}>
            <Radio
              sx={{
                transform: "scale(1.5)",
                color: '#FFFFFF',
                '&.Mui-checked': {
                  color: '#FFFFFF',
                },
              }}
            />
            <Typography
              sx={{
                fontFamily: '"Bebas Neue"',
                fontSize: 'calc(var(--s) * 20px)',
                color: '#004FA3',
                letterSpacing: 'calc(var(--s) * 0.5px)',
              }}>
              {option.label}
            </Typography>
          </Box>
        ))}
      </Box>
      {/* Navigation Buttons */}
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          gap: 'calc(var(--s) * 50px)',
          width: '100%',
          maxWidth: 'calc(var(--s) * 400px)',
          marginTop: 'calc(var(--s) * 10px)',
          marginBottom: 'calc(var(--s) * 30px)',
        }}>
        {/* Prev Button */}
        <Button
          sx={{
            background: 'linear-gradient(to bottom, #FFD700, #FFA500)',
            borderRadius: 'calc(var(--s) * 25px)',
            flex: 1,
            height: 'calc(var(--s) * 50px)',
            padding: 'calc(var(--s) * 10px) 0',
            '&:hover': {
              backgroundColor: '#E89610',
            },
          }}>
          <Typography
            sx={{
              fontFamily: '"Bebas Neue"',
              fontSize: 'calc(var(--s) * 32px)',
              color: '#004FA3',
              letterSpacing: 'calc(var(--s) * 1px)',
            }}>
            PREV
          </Typography>
        </Button>

        {/* Next Button */}
        <Button
          sx={{
            background: 'linear-gradient(to bottom, #FFD700, #FFA500)',
            borderRadius: 'calc(var(--s) * 25px)',
            flex: 1,
            height: 'calc(var(--s) * 50px)',
            padding: 'calc(var(--s) * 4px) 0',
            '&:hover': {
              backgroundColor: '#E89610',
            },
          }}>
          <Typography
            sx={{
              fontFamily: '"Bebas Neue"',
              fontSize: 'calc(var(--s) * 32px)',
              color: '#004FA3',
              letterSpacing: 'calc(var(--s) * 1px)',
            }}>
            NEXT
          </Typography>
        </Button>
      </Box>
    </Box>
  );
};

export default GamePlay;
