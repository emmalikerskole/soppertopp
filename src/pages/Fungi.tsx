import { Box } from "@mui/material";
import NavBar from "../components/NavBar";
import { ObservationList } from "../components/ObservationList";
import { useParams } from "react-router-dom";

export const Fungi = () => {
  const { id } = useParams();

  return (
    <Box sx={{ width: "100%" }}>
      <NavBar />
      <ObservationList fungiId={id} />
    </Box>
  );
};
