import { useEffect } from "react";
import { useRecoilValue, useRecoilState, useSetRecoilState } from "recoil";
import {
    selectedGenusState,
    selectedRiskLevelState,
    activeGenusState,
    activeRiskLevelState,
} from "../states/filterState";
import {
    selectedSearchState,
    activeSearchState,
    isSearchActivationAutoState,
    selectedBatchSizeState,
    activeBatchSizeState,
} from "../states/searchState";
import { selectedSortState, activeSortState } from "../states/sortState";

/**
 * A custom hook for updating active search parameters with the selected one whenever search is
 * automatic
 */
export const useUpdateActiveSearchParams = () => {
    const selectedSearch = useRecoilValue(selectedSearchState);
    const selectedGenus = useRecoilValue(selectedGenusState);
    const selectedRiskLevel = useRecoilValue(selectedRiskLevelState);
    const selectedSort = useRecoilValue(selectedSortState);
    const setActiveSearch = useSetRecoilState(activeSearchState);
    const setActiveGenus = useSetRecoilState(activeGenusState);
    const setActiveRiskLevel = useSetRecoilState(activeRiskLevelState);
    const setActiveSort = useSetRecoilState(activeSortState);
    const isSearchActivationAuto = useRecoilValue(isSearchActivationAutoState);
    const [selectedBatchSize] = useRecoilState(selectedBatchSizeState);
    const setActiveBatchSize = useSetRecoilState(activeBatchSizeState);

    const updateActiveSearchParameters = () => {
        setActiveSearch(selectedSearch);
        setActiveGenus(selectedGenus);
        setActiveRiskLevel(selectedRiskLevel);
        setActiveSort(selectedSort);
        setActiveBatchSize(selectedBatchSize);
    };

    useEffect(() => {
        if (isSearchActivationAuto) {
            updateActiveSearchParameters();
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [
        selectedGenus,
        selectedRiskLevel,
        selectedSort,
        isSearchActivationAuto,
    ]);
};
