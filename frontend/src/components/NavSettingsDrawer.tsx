import * as React from "react";
import {
  IconButton,
  Slider,
  ToggleButton,
  Tooltip,
  Typography,
  ToggleButtonGroup,
} from "@mui/material";
import Box from "@mui/material/Box";
import Drawer from "@mui/material/Drawer";
import List from "@mui/material/List";
import Divider from "@mui/material/Divider";
import ListItem from "@mui/material/ListItem";
import MoreVertRoundedIcon from "@mui/icons-material/MoreVertRounded";
import LightModeIcon from "@mui/icons-material/LightMode";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import CloseIcon from "@mui/icons-material/Close";
import { useRecoilState } from "recoil";
import {
  isSearchActivationAutoState,
  selectedBatchSizeState,
} from "../states/searchState";
import { useScreenBreakPoints } from "../hooks/useScreenBreakPoints";
import { useThemeContext } from "../hooks/useThemeContext";

export default function NavSettingsDrawer() {
  const [drawerOpen, setDrawerOpen] = React.useState(false);
  const [isSearchActivationAuto, setIsSearchActivationAuto] = useRecoilState(
    isSearchActivationAutoState,
  );
  const [selectedBatchSize, setSelectedBatchSize] = useRecoilState(
    selectedBatchSizeState,
  );
  const { isScreenMinimumSmall } = useScreenBreakPoints();
  const { theme, mode, toggleColorMode } = useThemeContext();

  React.useEffect(() => {
    localStorage.setItem(
      "isSearchActivationAuto",
      JSON.stringify(isSearchActivationAuto),
    );
  }, [isSearchActivationAuto]);

  React.useEffect(() => {
    localStorage.setItem("selectedBatchSize", String(selectedBatchSize));
  }, [selectedBatchSize]);

  const toggleDrawer =
    (open: boolean) => (event: React.KeyboardEvent | React.MouseEvent) => {
      if (
        event &&
        event.type === "keydown" &&
        ((event as React.KeyboardEvent).key === "Tab" ||
          (event as React.KeyboardEvent).key === "Shift" ||
          (event as React.KeyboardEvent).key === " ") // Prevent closing on spacebar
      ) {
        return;
      }

      if (
        event &&
        event.type === "keydown" &&
        (event as React.KeyboardEvent).key === "Escape"
      ) {
        setDrawerOpen(false);
        return;
      }

      setDrawerOpen(open);
    };

  const marks = [
    {
      value: 6,
      label: "6",
    },
    {
      value: 12,
      label: "12",
    },
    {
      value: 18,
      label: "18",
    },
    {
      value: 24,
      label: "24",
    },
  ];

  function valuetext(value: number) {
    return `${value}`;
  }

  function valueLabelFormat(value: number) {
    return `${value}`;
  }

  const handleColorMode = (
    _event: React.MouseEvent<HTMLElement>,
    newColorMode: string,
  ) => {
    if (
      (mode === "light" && newColorMode === "dark") ||
      (mode === "dark" && newColorMode === "light")
    ) {
      toggleColorMode();
    }
  };

  const handleSearchActivation = (
    _event: React.MouseEvent<HTMLElement>,
    newSearchActivation: boolean,
  ) => {
    if (newSearchActivation !== null) {
      setIsSearchActivationAuto(newSearchActivation);
    }
  };

  const handleSelectedBatchSizeChange = (
    _event: Event,
    value: number | number[],
  ) => {
    const newSize = Array.isArray(value) ? value[0] : value;
    setSelectedBatchSize(Number(newSize));
  };

  const commonToggleButtonStyle = {
    "&.Mui-selected": {
      backgroundColor:
        mode === "light" ? "rgba(226,92,40,0.2)" : "rgba(226,92,40,0.07)",
      border: `1px solid ${theme.palette.primary.main}`,
    },
    "&.Mui-hovered": {
      backgroundColor:
        mode === "light" ? "rgba(226,92,40,0.3)" : "rgba(226,92,40,0.14)",
      border: `1px solid ${theme.palette.primary.main}`,
      color: theme.palette.primary.main,
    },
  };

  const list = () => (
    <Box
      sx={{
        width: isScreenMinimumSmall ? 220 : "100vw",
        backgroundColor: theme.palette.background.paper,
        height: "100%",
      }}
    >
      <List sx={{ display: "flex", justifyContent: "left" }}>
        <Typography variant="body1" sx={{ ml: 2, textAlign: "left" }}>
          Innstillinger
        </Typography>
        <IconButton
          onClick={toggleDrawer(false)}
          sx={{
            height: "30px",
            width: "30px",
            mx: "5x",
            position: "absolute",
            right: 8,
            top: 5,
          }}
        >
          <CloseIcon fontSize="small" />
        </IconButton>
      </List>
      <Divider />
      <List
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
        }}
      >
        <Typography variant="body2" sx={{ mt: 0.5, ml: 2, textAlign: "left" }}>
          Fargemodus
        </Typography>
        <ListItem
          key={"ColorTheme"}
          disablePadding
          sx={{ justifyContent: "center", mt: 0.5, mb: 2 }}
        >
          <ToggleButtonGroup
            size="small"
            exclusive
            onChange={handleColorMode}
            value={mode}
            aria-label="colorTheme"
          >
            <ToggleButton
              value="light"
              sx={{
                ...commonToggleButtonStyle,
                borderRightColor: theme.palette.primary.main,
              }}
            >
              <LightModeIcon fontSize="small" sx={{ mr: 0.5 }} />
              <Typography
                variant="body2"
                textTransform={"none"}
                sx={{ textAlign: "left", color: "inherit" }}
              >
                Lys
              </Typography>
            </ToggleButton>
            <ToggleButton
              value="dark"
              sx={{
                ...commonToggleButtonStyle,
                borderLeftColor: theme.palette.primary.main,
              }}
            >
              <DarkModeIcon fontSize="small" sx={{ mr: 0.5 }} />
              <Typography
                variant="body2"
                textTransform={"none"}
                sx={{ textAlign: "left" }}
              >
                Mørk
              </Typography>
            </ToggleButton>
          </ToggleButtonGroup>
        </ListItem>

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
            aria-label="search"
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

        <Typography variant="body2" sx={{ ml: 2, textAlign: "left" }}>
          Antall lastede sopper
        </Typography>
        <ListItem
          key={"SearchReturns"}
          disablePadding
          sx={{ justifyContent: "center", mt: -0.5, mb: 2 }}
        >
          <Slider
            aria-label="Restricted values"
            value={selectedBatchSize}
            onChange={handleSelectedBatchSizeChange}
            valueLabelFormat={valueLabelFormat}
            getAriaValueText={valuetext}
            step={null}
            valueLabelDisplay="auto"
            marks={marks}
            max={24}
            min={6}
            sx={{
              width: "65%",
              "& .MuiSlider-thumb": {
                color: theme.palette.primary.main,
                width: "15px",
                height: "15px",
              },
              "& .MuiSlider-track": {
                color: theme.palette.primary.main,
              },
              "& .MuiSlider-rail": {
                color: theme.palette.primary.main,
              },
              "& .MuiSlider-active": {
                color: theme.palette.secondary.main,
              },
            }}
          />
        </ListItem>
      </List>
      <Box
        sx={{
          backgroundColor: theme.palette.background.paper,
          height: "420px",
        }}
      ></Box>
    </Box>
  );

  return (
    <div>
      <Tooltip arrow title="Instillinger">
        <IconButton
          onClick={toggleDrawer(true)}
          sx={{
            height: "35px",
            width: "35px",
            mx: "10px",
            color: theme.palette.primary.light,
          }}
        >
          <MoreVertRoundedIcon fontSize="medium" />
        </IconButton>
      </Tooltip>

      <Drawer anchor="right" open={drawerOpen} onClose={toggleDrawer(false)}>
        {list()}
      </Drawer>
    </div>
  );
}
