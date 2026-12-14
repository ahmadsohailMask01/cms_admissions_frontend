import React from 'react';
import { Box, Typography } from '@mui/material';
import { purple } from '@mui/material/colors';
import BasicLayout from "layouts/authentication/components/BasicLayout";
const primary = purple[500]; // #f44336

export default function Error() {
  return (
    <BasicLayout>
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '100vh',
        backgroundColor: primary,
      }}
    >
      <Typography variant="h1" style={{ color: 'white' }}>
        404
      </Typography>
    </Box>
    </BasicLayout>
  );
}