import { MockedProvider } from "@apollo/client/testing";
import { render, screen, waitFor } from "@testing-library/react";
import React from "react";
import { RecoilRoot } from "recoil";
import { vi, describe, beforeEach, expect, test } from "vitest";
import { RecoilObserver } from "./RecoilObserver";
import {
    activeSearchState,
    selectedSearchState,
} from "../../src/states/searchState";
import { SearchResults } from "../../src/pages/SearchResults";
import { MemoryRouter } from "react-router-dom";
import userEvent from "@testing-library/user-event";
import { GET_FUNGI_FOR_LIST } from "../../src/api/fungusQueries";

describe("Tests components related to search", () => {
    const onActiveSearchStateChange = vi.fn();
    const onSelectedSearchStateChange = vi.fn();
    window.scrollTo = () => {}; // Mock scrollTo to prevent errors

    const mocks = [
        {
            request: {
                query: GET_FUNGI_FOR_LIST,
                variables: {
                    search: "",
                    genus: [],
                    riskLevel: [],
                    first: 24,
                    offset: 0,
                    orderBy: undefined,
                    order: undefined,
                },
            },
            result: {
                data: {
                    getFungiForList: {
                        fungiList: [
                            {
                                id: "1",
                                name: "Hasselslørsopp",
                                latinName: "Cortinarius cotoneus",
                                riskLevel: "VU",
                            },
                            {
                                id: "2",
                                name: "Gullskjellet slørsopp",
                                latinName: "Cortinarius humicola",
                                riskLevel: "EN",
                            },
                        ],
                        matches: 2,
                    },
                },
            },
        },
        {
            request: {
                query: GET_FUNGI_FOR_LIST,
                variables: {
                    search: "blå",
                    genus: [],
                    riskLevel: [],
                    first: 24,
                    offset: 0,
                    orderBy: undefined,
                    order: undefined,
                },
            },
            result: {
                data: {
                    getFungiForList: {
                        fungiList: [
                            {
                                id: "3",
                                name: "Blå bitterslørsopp",
                                latinName: "Cortinarius croceocaeruleus",
                                riskLevel: "EN",
                            },
                        ],
                        matches: 1,
                    },
                },
            },
        },
    ];

    let navSearchBar: HTMLInputElement;
    let searchResetButton: HTMLButtonElement;
    let searchConfirmButton: HTMLButtonElement;

    beforeEach(() => {
        render(
            <MockedProvider mocks={mocks} addTypename={false}>
                <RecoilRoot>
                    <MemoryRouter>
                        <RecoilObserver
                            node={activeSearchState}
                            onChange={onActiveSearchStateChange}
                        />
                        <RecoilObserver
                            node={selectedSearchState}
                            onChange={onSelectedSearchStateChange}
                        />
                        <SearchResults />
                    </MemoryRouter>
                </RecoilRoot>
            </MockedProvider>
        );
        navSearchBar = screen.getByPlaceholderText(
            "Søk etter sopp..."
        ) as HTMLInputElement;
        searchResetButton = screen.getByTestId(
            "ReplayRoundedIcon"
        ) as HTMLButtonElement;
        searchConfirmButton = searchConfirmButton = screen.getByTestId(
            "searchConfirmButton"
        ) as HTMLButtonElement;
    });

    test("Testing if all elements are rendered", async () => {
        expect(navSearchBar).toBeDefined();
        expect(searchResetButton).toBeDefined();
        expect(searchConfirmButton).toBeDefined();
    });

    test("Testing that the search bar can be altered, that the correct states are set accordingly, and that correct results show", async () => {
        await waitFor(() => {
            expect(screen.getByText("Hasselslørsopp")).toBeDefined();
            expect(screen.getByText("Gullskjellet slørsopp")).toBeDefined();
            expect(screen.queryByText("Blå bitterslørsopp")).toBeNull();
            expect(screen.getByText("Søket fant 2 sopper")).toBeDefined();
        });
        userEvent.type(navSearchBar, "blå");
        await waitFor(() => {
            expect(navSearchBar.value).toBe("blå");
            expect(onSelectedSearchStateChange).toHaveBeenLastCalledWith("blå");
            expect(onActiveSearchStateChange).toHaveBeenLastCalledWith("");
            expect(screen.getByText("Hasselslørsopp")).toBeDefined();
            expect(screen.getByText("Gullskjellet slørsopp")).toBeDefined();
            expect(screen.queryByText("Blå bitterslørsopp")).toBeNull();
            expect(screen.getByText("Søket fant 2 sopper")).toBeDefined();
        });
        userEvent.click(searchConfirmButton);
        await waitFor(() => {
            expect(onActiveSearchStateChange).toHaveBeenLastCalledWith("blå");
            expect(screen.queryByText("Hasselslørsopp")).toBeNull();
            expect(screen.queryByText("Gullskjellet slørsopp")).toBeNull();
            expect(screen.getByText("Blå bitterslørsopp")).toBeDefined();
            expect(screen.getByText("Søket fant 1 sopp")).toBeDefined();
        });
        userEvent.click(searchResetButton);
        await waitFor(() => {
            expect(navSearchBar.value).toBe("");
            expect(onSelectedSearchStateChange).toHaveBeenLastCalledWith("");
            expect(onActiveSearchStateChange).toHaveBeenLastCalledWith("");
            expect(screen.getByText("Hasselslørsopp")).toBeDefined();
            expect(screen.getByText("Gullskjellet slørsopp")).toBeDefined();
            expect(screen.queryByText("Blå bitterslørsopp")).toBeNull();
            expect(screen.getByText("Søket fant 2 sopper")).toBeDefined();
        });
    });
});
