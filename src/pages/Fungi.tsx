import { Box } from "@mui/material";
import NavBar from "../components/NavBar";
import { ObservationList } from "../components/ObservationList";
import { useParams } from "react-router-dom";
import FungiList from "../components/FungiList";

export const Fungi = () => {
  const { id } = useParams();

  return (
    <Box sx={{ width: "100%" }}>
      <NavBar />
      <Box
        sx={{
          minWidth: "100%",
          width: "100%",
          minHeight: "95vh",
          display: "flex",
          mt: 5,
        }}
      >
        <Box
          sx={{
            marginTop: "75px",
            maxWidth: "1300px",
            minHeight: "100%",
            flex: "1",
          }}
        >
          <FungiList />
        </Box>
      </Box>
    </>
  );
};
