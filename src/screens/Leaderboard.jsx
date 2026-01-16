import { Box, Typography, Button } from '@mui/material';

const Leaderboard = () => {
  const leaderboardData = [
    { rank: 1, name: 'JOHN DOE', score: 1665 },
    { rank: 2, name: 'NAME 1', score: 825 },
    { rank: 3, name: 'NAME 2', score: 660 },
    { rank: 4, name: 'NAME 3', score: 515 },
    { rank: 5, name: 'NAME 4', score: 500 },
    { rank: 6, name: 'NAME 5', score: 250 },
    { rank: 7, name: 'NAME 6', score: 200 },
    { rank: 7, name: 'NAME 6', score: 200 },
    { rank: 7, name: 'NAME 6', score: 200 },
    { rank: 7, name: 'NAME 6', score: 200 },
    { rank: 7, name: 'NAME 6', score: 200 },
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
        marginTop: 'calc(var(--s) * 30px)',
      }}>
      {/* Leaderboard Card */}
      <Box
        sx={{
          background: '#004FA3',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          borderRadius: 'calc(var(--s) * 30px)',
          width: '100%',
          maxWidth: 'calc(var(--s) * 400px)',
          padding: 'calc(var(--s) * 25px) calc(var(--s) * 20px) calc(var(--s) * 30px) calc(var(--s) * 20px)',
          display: 'flex',
          flexDirection: 'column',
          gap: 'calc(var(--s) * 15px)',
        }}>
        {/* Title */}
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            marginBottom: 'calc(var(--s) * 10px)',
          }}>
          <Typography
            sx={{
              fontFamily: '"Bebas Neue"',
              fontSize: 'calc(var(--s) * 36px)',
              fontWeight: 400,
              color: '#FFFFFF',
              letterSpacing: 'calc(var(--s) * 1px)',
              lineHeight: '1',
            }}>
            LEADERBOARD
          </Typography>
          <Typography
            sx={{
              fontFamily: '"Bebas Neue"',
              fontSize: 'calc(var(--s) * 14px)',
              fontWeight: 400,
              color: '#FFFFFF',
              letterSpacing: 'calc(var(--s) * 1px)',
              marginTop: '-calc(var(--s) * -5px)',
            }}>
            WEEKLY LEADER-BOARD
          </Typography>
        </Box>

        {/* Leaderboard Entries */}
        {leaderboardData.map((entry) => (
          <Box
            key={entry.rank}
            sx={{
              background: 'linear-gradient(to bottom, #FFD700, #FFA500)',
              border: entry.rank === 1 ? 'calc(var(--s) * 3px)solid #FFFFFF' : 'none',
              borderRadius: 'calc(var(--s) * 25px)',
              padding: 'calc(var(--s) * 12px) calc(var(--s) * 15px)',
              display: 'flex',
              alignItems: 'center',
              gap: 'calc(var(--s) * 15px)',
            }}>
            {/* Rank Circle */}
            <Box
              sx={{
                backgroundColor: '#FFFFFF',
                borderRadius: '50%',
                width: 'calc(var(--s) * 35px)',
                height: 'calc(var(--s) * 35px)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}>
              <Typography
                sx={{
                  fontFamily: '"Bebas Neue"',
                  fontSize: 'calc(var(--s) * 20px)',
                  color: '#004FA3',
                  fontWeight: 700,
                }}>
                {entry.rank}
              </Typography>
            </Box>

            {/* Name */}
            <Typography
              sx={{
                fontFamily: '"Bebas Neue"',
                fontSize: 'calc(var(--s) * 20px)',
                color: '#004FA3',
                letterSpacing: 'calc(var(--s) * 0.5px)',
                flex: 1,
              }}>
              {entry.name}
            </Typography>

            {/* Score */}
            <Typography
              sx={{
                fontFamily: '"Bebas Neue"',
                fontSize: 'calc(var(--s) * 20px)',
                color: '#004FA3',
                letterSpacing: 'calc(var(--s) * 0.5px)',
                fontWeight: 700,
              }}>
              {entry.score}
            </Typography>
          </Box>
        ))}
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
        Lorem ipsum dolor sit amet, consectetur adipiscing elit,
        sed do eiusmod tempor incididunt ut labore et dolore magna
        aliqua.
      </Typography>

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

export default Leaderboard;
