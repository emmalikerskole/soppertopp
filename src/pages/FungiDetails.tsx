import { Box } from "@mui/material";
import FungiInfo from "../components/FungiInfo.tsx";
import NavBar from "../components/NavBar";
import {Navigate, useParams} from "react-router-dom";

/**
 * The page for displaying details of each mushroom
 *
 * @returns a page for displaying details of each mushroom
 */
export const FungiDetails = () => {

  const {fungiId} = useParams();

  if (fungiId === undefined) {
    return <Navigate replace to="/error" />
  }

  return (
    <>
      <NavBar />
      <Box
        sx={{
          minWidth: "100%",
          width: "100%",
          minHeight: "95vh",
          display: "flex",
        }} >
        <Box
          sx={{
            marginTop: "75px",
            maxWidth: "1300px",
            minHeight: "100%",
            flex: "1",
          }}
        >
          <FungiInfo fungiId={fungiId}/>
        </Box>
      </Box>
    </>

  );
};
