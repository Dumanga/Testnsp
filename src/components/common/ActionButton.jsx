import { Button, Typography } from "@mui/material"

/**
 * @param {{
 *  onclick?: () => void,
 *  buttonSx?: import("@mui/material").SxProps,
 *  textSx?: import("@mui/material").SxProps
 * }} props 
 */
export default function ActionButton(props) {
  return (
    <Button
      sx={{
        background: 'linear-gradient(to bottom, #ffe42b, #faa71a)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        borderRadius: 'calc(var(--s) * 50px)',
        width: '95%',
        maxWidth: 'calc(var(--s) * 400px)',
        minHeight: 'calc(var(--s) * 70px)',
        '&:hover': {
          opacity: 0.9,
        },
        ...props.buttonSx ?? {}
      }}>
      <Typography
        sx={{
          fontFamily: '"Bebas Neue"',
          fontSize: 'calc(var(--s) * 38px)',
          color: '#004FA3',
          ...props.textSx ?? {},
        }}>
        {props.children}
      </Typography>
    </Button>
  )
}
