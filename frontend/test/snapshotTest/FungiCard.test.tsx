import { describe, test, expect, beforeEach } from "vitest";
import { render } from "@testing-library/react";
import { FungusFromListData } from "../../src/api/fungusQueries";
import { FungiCard } from "../../src/components/fungiList/FungiListCard";
import { MemoryRouter } from "react-router-dom";
import React from "react";

let mockFungiCardData: FungusFromListData = {
    id: 1,
    name: "",
    latinName: "",
    riskLevel: "",
};

beforeEach(() => {
    mockFungiCardData = {
        id: 1,
        name: "mock fungus",
        latinName: "mock latin name",
        riskLevel: "EN",
    };
});

describe("FungiCard test", () => {
    test("fungicard", () => {
        const card = render(
            <MemoryRouter>
                <FungiCard
                    fungus={mockFungiCardData}
                    setIsNewObservationFormVisible={() => false}
                />
            </MemoryRouter>
        );

        expect(card).toMatchSnapshot();
    });
});
