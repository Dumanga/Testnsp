import { Box } from '@mui/material';

import ActionButton from "../components/common/ActionButton"

const Welcome = () => {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: '0 calc(var(--s) * 30px)',
        flex: 1,
        gap: 'calc(var(--s) * 30px)',
        marginTop: 'calc(var(--s) * 50px)',
      }}>
      {/* Logo Card */}
      <Box
        component="img"
        src="/assets/images/welcomebg.png"
        alt="Welcome"
        sx={{
          width: '100%',
          maxWidth: 'calc(var(--s) * 400px)',
          height: 'auto',
          display: 'block',
          marginBottom: 'calc(var(--s) * 16px)',
        }}
      />
      <ActionButton>
        PLAY
      </ActionButton>
      <ActionButton>
        LEADERBOARD
      </ActionButton>
      <ActionButton>
        INSTRUCTIONS
      </ActionButton>
    </Box>
  );
};

export default Welcome;
