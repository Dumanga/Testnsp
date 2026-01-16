import { Box } from '@mui/material';

const Layout = ({ children }) => {
  return (
    <Box
      sx={{
        position: 'fixed',
        width: '100vw',
        height: 'var(--h)',
        overflowY: 'auto',
        left: 0,
        top: 0
      }}>
      <Box
        sx={{
          minHeight: 'var(--h)',
          display: 'flex',
          flexDirection: 'column',
          maxWidth: 'var(--w)',
          margin: '0 auto',
          width: '100%',
          position: 'relative',
        }}>
        {/* Upper gradient section */}
        <Box
          sx={{
            background: 'linear-gradient(to bottom, #FFD700, #FFA500)',
            height: 'calc(var(--s) * 150px)',
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            zIndex: 0,
          }}
        />
        {/* Lower texture section */}
        <Box
          sx={{
            backgroundImage: 'url(/assets/images/texture.png)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            position: 'absolute',
            top: 'calc(var(--s) * 120px)',
            borderTopLeftRadius: 'calc(var(--s) * 40px)',
            borderTopRightRadius: 'calc(var(--s) * 40px)',
            left: 0,
            right: 0,
            bottom: 0,
            zIndex: 0,
          }}
        />
        {/* Content */}
        <Box sx={{
          position: 'relative',
          zIndex: 1,
          display: 'flex',
          flexDirection: 'column',
          flex: 1
        }}>
          {children}
        </Box>
      </Box>
    </Box>
  );
};

export default Layout;
