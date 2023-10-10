import { Box } from "@mui/material";
import FungiInfo from "../components/FungiInfo.tsx";
import NavBar from "../components/NavBar";
import { Navigate, useParams } from "react-router-dom";

/**
 * The page for displaying details of each mushroom
 *
 * @returns a page for displaying details of each mushroom
 */
export const FungiDetails = () => {
  const { fungiId } = useParams();

  if (fungiId === undefined) {
    return <Navigate replace to="/error" />;
  }

  return (
    <>
      <NavBar />
      <Box
        sx={{
          minHeight: "80vh",
          my: 10,
        }}
      >
        <FungiInfo fungiId={fungiId} />
      </Box>
    </>
  );
};
