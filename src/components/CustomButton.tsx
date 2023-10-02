import { Button, Typography, styled } from "@mui/material";
import { blackOlive, flame } from "../utils/colorPalette";

interface Props {
  label: string;
  onClick: () => void;
}

const StyledButton = styled(Button)({
  boxShadow: "none",
  width: "110px",
  textTransform: "none",
  fontSize: 16,
  padding: "6px 12px",
  lineHeight: 1.5,
  backgroundColor: flame,
  "&:hover": {
    backgroundColor: blackOlive,
    boxShadow: "none",
  },
  "&:active": {
    boxShadow: "none",
    backgroundColor: flame,
  },
});

/**
 * A React functional component for a button
 *
 * @param label The text displayed by the button
 * @param onClick A function on the form () => void, defining what happens when the button is
 * clicked
 *
 * @returns A styled React functional component for a button
 */
export const CustomButton = ({ label, onClick }: Props) => {
  return (
    <StyledButton
      variant="contained"
      onClick={onClick}
      sx={{
        px: "20px",
        ml: "10px",
      }}
    >
      <Typography variant="body2">{label}</Typography>
    </StyledButton>
  );
};
