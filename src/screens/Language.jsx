import { Box } from '@mui/material';

import ActionButton from '../components/common/ActionButton';

const Language = () => {
  return (
    <Box
      sx={{
        minHeight: '100%',
        display: 'flex',
        flexDirection: 'column',
        maxWidth: 'calc(var(--s) * 500px)',
        marginTop: 'calc(var(--s) * 90px)',
        width: '100%',
      }}>
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          padding: '0 calc(var(--s) * 30px)',
          flex: 1,
          gap: 'calc(var(--s) * 20px)',
          marginTop: 'calc(var(--s) * 80px)',
        }}>
        <ActionButton>
          SINHALA
        </ActionButton>
        <ActionButton>
          ENGLISH
        </ActionButton>
        <ActionButton>
          TAMIL
        </ActionButton>
      </Box>
    </Box>
  );
};

export default Language;
