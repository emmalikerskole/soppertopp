import { useSetRecoilState } from "recoil";
import {
    checkboxGenusState,
    checkboxRiskLevelState,
} from "../states/filterState";
import { selectedSortState } from "../states/sortState";
import { selectedSearchState } from "../states/searchState";

/**
 * A custom hook for returning a callback function that resets search parameters when called
 *
 * @returns () => void - A callback function
 */
export const useResetSearchParams = () => {
    const setSelectedSearch = useSetRecoilState(selectedSearchState);
    const setCheckboxGenus = useSetRecoilState(checkboxGenusState);
    const setCheckboxRiskLevel = useSetRecoilState(checkboxRiskLevelState);
    const setSelectedSort = useSetRecoilState(selectedSortState);

    return () => {
        setSelectedSearch("");
        setCheckboxGenus({});
        setCheckboxRiskLevel({});
        setSelectedSort("");
    };
};
