import { Dayjs } from "dayjs";
import { LatLng } from "leaflet";
import pointInPolygon from "point-in-polygon";
import { norwayBounds } from "./norwayBounds";

/**
 * Image upload validation. Checks whether either an image is not uploaded, or whether the image
 * size is under or equal to 1 MB.
 *
 * @param image A file to validate
 * @returns A boolean
 */
export const isImageInputWithinSize = (image: File | null) => {
    return !image || image?.size <= 1048576;
};

/**
 * Date input validation. Checks whether the input date is either today or the day before today.
 *
 * @param date A Dayjs object to validate
 * @returns A boolean
 */
export const isDateTodayOrBefore = (date: Dayjs | null) => {
    if (!date) {
        return false;
    }
    const today = new Date();
    return date.isSame(today, "day") || date.isBefore(today, "day");
};

/**
 * String input validation. Checks whether a string is not merely whitespace.
 *
 * @param inputString A string to validate
 * @returns A boolean
 */
export const isStringInputValid = (inputString: string) => {
    return inputString.trim() !== "";
};

/**
 * Position validation. Checks whether the position is roughly within the borders of either
 * mainland Norway or Svalbard.
 *
 * @param position A LatLng object containing the longitude and latitude of the position to check
 * @returns A boolean
 */
export const isPositionInsideNorway = (position: LatLng) => {
    const point = [position.lng, position.lat];
    return (
        pointInPolygon(
            point,
            norwayBounds.features[0].geometry.coordinates[0]
        ) ||
        pointInPolygon(point, norwayBounds.features[1].geometry.coordinates[0])
    );
};
