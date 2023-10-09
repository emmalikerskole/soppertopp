// recoilState.ts
import { atom } from 'recoil';
import { FungiSpecies } from '../utils/fungiData';
import { fungiData } from '../utils/fungiData'; 

// Slice the data to only include the first 30 species
const initialFungiData: FungiSpecies[] = fungiData.slice(0, 30);

export const fungiListState = atom<FungiSpecies[]>({
  key: 'fungiListState',
  default: initialFungiData, 
});
