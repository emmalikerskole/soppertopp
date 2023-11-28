import { Button, CircularProgress, Typography, styled } from "@mui/material";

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
});

/**
 * A React functional component for a load button
 *
 * @param label The text displayed by the button
 * @param onClick A function on the form () => void, defining what happens when the button is
 * clicked
 *
 * @returns A styled React functional component for a load button
 */
export const CustomLoadButton = ({ label, onClick }: Props) => {
    return (
        <StyledButton
            variant="contained"
            onClick={onClick}
            disabled
            sx={{ justifyContent: "left", paddingLeft: 2 }}
        >
            <Typography variant="body2">{label}</Typography>
            <CircularProgress
                size={16}
                color="inherit"
                sx={{
                    color: "inherit",
                    animationDuration: "2000ms",
                    position: "absolute",
                    right: 13,
                }}
            />
        </StyledButton>
    );
};
