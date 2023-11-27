import { Typography } from "@mui/material";
import { GetFungusReturnData } from "../../api/fungusQueries";

interface Props {
    fungusData: GetFungusReturnData;
}

/**
 * A React functional component for displaying the taxonomy of a fungus species
 *
 * @param fungusData, an object of type GetFungusReturnData, which contains necessary fetched data
 * @returns A React functional component
 */
export const FungusInfoTaxonomy = ({ fungusData }: Props) => {
    return (
        <Typography variant="subtitle2" color="textSecondary">
            {fungusData.getFungusBasedOnId.division},{" "}
            {fungusData.getFungusBasedOnId.class},{" "}
            {fungusData.getFungusBasedOnId.order},{" "}
            {fungusData.getFungusBasedOnId.family},{" "}
            {fungusData.getFungusBasedOnId.genus},{" "}
            {fungusData.getFungusBasedOnId.subgenus}
        </Typography>
    );
};
