import { Box } from "@mui/material";
import NavBar from "../components/NavBar";
import { Navigate, useParams } from "react-router-dom";
import { FungusInfo } from "../components/FungusInfo";

/**
 * The page for displaying details of each mushroom
 *
 * @returns a page for displaying details of each mushroom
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
        <FungusInfo fungusId={parseInt(id)} />
      </Box>
    </Box>
  );
};
