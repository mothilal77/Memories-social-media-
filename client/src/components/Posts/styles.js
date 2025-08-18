import { styled } from '@mui/material/styles';

export const classes = {
  mainContainer: styled('div')(({ theme }) => ({
    display: 'flex',
    flexDirection: 'column',   // Stack children vertically
    alignItems: 'center',
  })),
  smMargin: styled('div')(({ theme }) => ({
    margin: theme.spacing(1),
  })),
  actionDiv: styled('div')(() => ({
    textAlign: 'center',
  })),
};
