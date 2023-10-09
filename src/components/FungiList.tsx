import { Box } from '@mui/material';
import { FungiCard } from './FungiListCard';
import { useRecoilValue } from 'recoil';
import { fungiListState } from '../states/fungiListState'; 
import { useState } from 'react';
import { CustomButton } from './CustomButton';


/**
 * A React functional component for displaying list of fungi cards
 *
 * @returns A React functional component for a list of fungi cards
 */
export default function FungiList() {
  const fungiList = useRecoilValue(fungiListState);
  const [visibleCards, setVisibleCards] = useState(6); // Initial number of visible cards

  const loadMoreCards = () => {
    const newVisibleCards = visibleCards + 6; // Increase the number of visible cards
    setVisibleCards(newVisibleCards);
  };

  return (
    <Box>
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'row',
          flexWrap: 'wrap',
          justifyContent: 'center',
          width: '100%',
        }}
      >
        {fungiList.slice(0, visibleCards).map((fungus, index) => (
          <FungiCard key={index} fungus={fungus} />
          ))}

      </Box>
      {visibleCards < fungiList.length && (
        <CustomButton label="Last flere" onClick={loadMoreCards} />
      )}

    </Box>
  );
}
