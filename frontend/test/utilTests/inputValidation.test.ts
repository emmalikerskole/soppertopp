import { describe, expect, test } from "vitest";
import {
    isDateTodayOrBefore,
    isImageInputWithinSize,
    isPositionInsideNorway,
    isStringInputValid,
} from "../../src/utils/inputValidationMethods";
import dayjs from "dayjs";
import { LatLng } from "leaflet";

describe("Tests the input validation for adding a new observation", () => {
    test("Tests the image validation", () => {
        const nullImage = null;
        expect(isImageInputWithinSize(nullImage)).toBe(true);

        const validImage = new File([""], "validImage.jpg", {
            type: "image/jpeg",
            lastModified: 1,
        });
        Object.defineProperty(validImage, "size", { value: 1024 * 1024 - 1 }); // slightly less than 1 MB
        expect(isImageInputWithinSize(validImage)).toBe(true);

        const invalidImage = new File([""], "invalidImage.jpg", {
            type: "image/jpeg",
            lastModified: 1,
        });
        Object.defineProperty(invalidImage, "size", { value: 1024 * 1024 + 1 }); // slightly more than 1MB
        expect(isImageInputWithinSize(invalidImage)).toBe(false);
    });

    test("Tests the date validation", () => {
        const futureDate = dayjs().add(1, "day");
        expect(isDateTodayOrBefore(futureDate)).toBe(false);

        const today = dayjs();
        expect(isDateTodayOrBefore(today)).toBe(true);

        const pastDate = dayjs().subtract(1, "day");
        expect(isDateTodayOrBefore(pastDate)).toBe(true);

        const nullDate = null;
        expect(isDateTodayOrBefore(nullDate)).toBe(false);
    });

    test("Tests the text input validation", () => {
        const emptyString = "";
        expect(isStringInputValid(emptyString)).toBe(false);

        const stringWithOnlyWhitespace = "   ";
        expect(isStringInputValid(stringWithOnlyWhitespace)).toBe(false);

        const validString = "Valid";
        expect(isStringInputValid(validString)).toBe(true);

        const validStringWithWhitespace = "Valid string with whitespace";
        expect(isStringInputValid(validStringWithWhitespace)).toBe(true);
    });

    test("Tests the position input validation", () => {
        const trondheimPosition: LatLng = new LatLng(63.429887, 10.392274);
        expect(isPositionInsideNorway(trondheimPosition)).toBe(true);

        const tromsoPosition: LatLng = new LatLng(69.673282, 18.949602);
        expect(isPositionInsideNorway(tromsoPosition)).toBe(true);

        const osloPosition: LatLng = new LatLng(59.954277, 10.729753);
        expect(isPositionInsideNorway(osloPosition)).toBe(true);

        const longyearbyenPosition: LatLng = new LatLng(78.221676, 15.655429);
        expect(isPositionInsideNorway(longyearbyenPosition)).toBe(true);

        const londonPosition: LatLng = new LatLng(51.508658, -0.157484);
        expect(isPositionInsideNorway(londonPosition)).toBe(false);

        const swakopmundPosition: LatLng = new LatLng(-22.640262, 14.5711396);
        expect(isPositionInsideNorway(swakopmundPosition)).toBe(false);

        const aarePosition: LatLng = new LatLng(63.399047, 13.080797);
        expect(isPositionInsideNorway(aarePosition)).toBe(false);

        const someWhereInTheNorwegianOcean: LatLng = new LatLng(
            66.483201,
            4.1216182
        );
        expect(isPositionInsideNorway(someWhereInTheNorwegianOcean)).toBe(
            false
        );
    });
});
