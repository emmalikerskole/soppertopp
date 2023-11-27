import { useEffect } from "react";
import { useSetRecoilState } from "recoil";
import {
    checkboxGenusState,
    checkboxRiskLevelState,
} from "../states/filterState";
import { selectedSearchState } from "../states/searchState";
import { selectedSortState } from "../states/sortState";
import { scrollState } from "../states/scrollState";

/**
 * Custom hook for clearing all variables related to search, including selected filters, sorting
 * order and entered search term. Also clears the saved scroll value.
 */
export const useClearSearchOptions = () => {
    const setSelectedSearch = useSetRecoilState(selectedSearchState);
    const setCheckboxGenus = useSetRecoilState(checkboxGenusState);
    const setCheckboxRiskLevel = useSetRecoilState(checkboxRiskLevelState);
    const setSelectedSort = useSetRecoilState(selectedSortState);
    const setScrollPosition = useSetRecoilState(scrollState);

    useEffect(() => {
        setSelectedSearch("");
        setCheckboxGenus({});
        setCheckboxRiskLevel({});
        setSelectedSort("");
        setScrollPosition(0);
    });
};
