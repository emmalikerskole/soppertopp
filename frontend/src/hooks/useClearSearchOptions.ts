import { useEffect } from "react";
import { useSetRecoilState } from "recoil";
import { checkboxState } from "../states/filterState";
import { searchBarState } from "../states/searchState";
import { sortState } from "../states/sortState";
import { scrollState } from "../states/scrollState";

/**
 * Custom hook for clearing all variables related to search, including selected filters, sorting
 * order and entered search term. Also clears the saved scroll value.
 */
export const useClearSearchOptions = () => {
  const setSearchBarValue = useSetRecoilState(searchBarState);
  const setCheckboxValues = useSetRecoilState(checkboxState);
  const setSort = useSetRecoilState(sortState);
  const setScrollPosition = useSetRecoilState(scrollState);

  useEffect(() => {
    setSearchBarValue("");
    setCheckboxValues({});
    setSort("");
    setScrollPosition(0);
  });
};
