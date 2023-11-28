import { Box } from "@mui/material";
import { NavBar } from "../components/navbar/NavBar";
import { Navigate, useParams } from "react-router-dom";
import { FungusInfoDisplay } from "../components/fungusInfo/FungusInfoDisplay";

/**
 * The page for displaying details of each fungus
 *
 * @returns a page for displaying details of each fungus
 */
export const Fungi = () => {
    const { id } = useParams();

    if (id === undefined) {
        return <Navigate replace to="/error" />;
    }

    return (
        <Box sx={{ width: "100%" }}>
            <NavBar />
            <Box sx={{ minHeight: "80vh", my: 10 }}>
                <FungusInfoDisplay fungusId={parseInt(id)} />
            </Box>
        </Box>
    );
};
