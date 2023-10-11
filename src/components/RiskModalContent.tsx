import * as React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import RiskLevelList from './RiskLevelList';
import { flame } from "../utils/colorPalette";

const RiskModalContent: React.FC<{ fungusName: string, riskLevel: string }> = ({ fungusName, riskLevel }) => {
  return (
    <Box sx={{
      display: 'flex',
      flexDirection: 'column',
      position: 'absolute',
      top: '50%',
      left: '50%',
      transform: 'translate(-50%, -50%)',
      maxWidth: 650,
      width: '80%',
      maxHeight: '80%',
      bgcolor: 'background.paper',
      boxShadow: 24,
    }}>
      <Typography variant="h6" component="h2" 
        sx={{ mt: 2, textAlign: 'center', color: flame }} >
        IUCN Rødliste-kategorier
      </Typography>
      <Typography
        sx={{ m: 1, textAlign: 'center', color: "text.secondary" }} >
        {fungusName} har blitt kategorisert under risikonivå {riskLevel} av IUCN. Les mer om hver kategori under.
      </Typography>
      <RiskLevelList/>
    </Box>
  );
};

export default RiskModalContent;


