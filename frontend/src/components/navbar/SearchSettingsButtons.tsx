import {
    Typography,
    ListItem,
    ToggleButtonGroup,
    ToggleButton,
} from "@mui/material";
import { useRecoilState } from "recoil";
import { isSearchActivationAutoState } from "../../states/searchState";
import { useToggleButtonStyle } from "../../hooks/useToggleButtonStyle";
import { useThemeContext } from "../../hooks/useThemeContext";
import { useEffect } from "react";

/**
 * A React functional component for buttons toggling between automatic and click based search
 *
 * @returns A React functional component
 */
export const SeachSettingsButtons = () => {
    const [isSearchActivationAuto, setIsSearchActivationAuto] = useRecoilState(
        isSearchActivationAutoState
    );
    const commonToggleButtonStyle = useToggleButtonStyle();
    const { theme } = useThemeContext();

    useEffect(() => {
        localStorage.setItem(
            "isSearchActivationAuto",
            JSON.stringify(isSearchActivationAuto)
        );
    }, [isSearchActivationAuto]);

    const handleSearchActivation = (
        _event: React.MouseEvent<HTMLElement>,
        newSearchActivation: boolean
    ) => {
        if (newSearchActivation !== null) {
            setIsSearchActivationAuto(newSearchActivation);
        }
    };

    return (
        <>
            <Typography variant="body2" sx={{ ml: 2, textAlign: "left" }}>
                Utfør søk ved
            </Typography>
            <ListItem
                key={"searchActivation"}
                disablePadding
                sx={{ justifyContent: "center", mt: 0.5, mb: 2 }}
            >
                <ToggleButtonGroup
                    size="small"
                    exclusive
                    onChange={handleSearchActivation}
                    value={isSearchActivationAuto}
                    aria-label="Søksaktivering"
                >
                    <ToggleButton
                        value={true}
                        sx={{
                            ...commonToggleButtonStyle,
                            borderRightColor: theme.palette.primary.main,
                        }}
                    >
                        <Typography
                            variant="body2"
                            textTransform={"none"}
                            sx={{ textAlign: "left" }}
                        >
                            Endring
                        </Typography>
                    </ToggleButton>
                    <ToggleButton
                        value={false}
                        sx={{
                            ...commonToggleButtonStyle,
                            borderLeftColor: theme.palette.primary.main,
                        }}
                    >
                        <Typography
                            variant="body2"
                            textTransform={"none"}
                            sx={{ textAlign: "left" }}
                        >
                            Søk-klikk
                        </Typography>
                    </ToggleButton>
                </ToggleButtonGroup>
            </ListItem>
        </>
    );
};
