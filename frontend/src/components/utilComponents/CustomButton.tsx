import { Button, SxProps, Theme, Typography, styled } from "@mui/material";
import { useThemeContext } from "../../hooks/useThemeContext";

interface Props {
    label: string;
    onClick: () => void;
    sx?: SxProps<Theme>;
}

/**
 * A React functional component for a button
 *
 * @param label The text displayed by the button
 * @param onClick A function on the form () => void, defining what happens when the button is
 * clicked
 *
 * @returns A styled React functional component for a button
 */
export const CustomButton = ({ label, onClick, sx }: Props) => {
    const { theme } = useThemeContext();

    const StyledButton = styled(Button)({
        boxShadow: "none",
        width: "110px",
        textTransform: "none",
        fontSize: 16,
        padding: "6px 12px",
        lineHeight: 1.5,
        "&:hover": {
            backgroundColor: theme.palette.secondary.main,
            boxShadow: "none",
            "& .MuiTypography-root": {
                color: "#edeae4", // Change text color to white on button hover
            },
        },
        "&:active": {
            boxShadow: "none",
            backgroundColor: theme.palette.primary.main,
        },
    });

    return (
        <StyledButton
            color="primary"
            variant="contained"
            onClick={onClick}
            sx={sx}
        >
            <Typography
                variant="body2"
                sx={{
                    typography: { color: "white" },
                    "&:hover": { color: "#edeae4" },
                }}
            >
                {label}
            </Typography>
        </StyledButton>
    );
};
