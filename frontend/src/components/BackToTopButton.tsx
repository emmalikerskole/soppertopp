import { useEffect, useState } from "react";
import { IconButton, Tooltip } from "@mui/material";
import ArrowUpwardRoundedIcon from "@mui/icons-material/ArrowUpwardRounded";
import { useThemeContext } from "../hooks/useThemeContext";

export const BackToTopButton = () => {
  const [isToTopButtonVisible, setIsToTopButtonVisible] = useState(false);
  const { theme } = useThemeContext();

  const goToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  useEffect(() => {
    const scrollPositionToShowButton = 1500;
    const handleScroll = () => {
      setIsToTopButtonVisible(window.scrollY > scrollPositionToShowButton);
    };
    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <>
      {isToTopButtonVisible && (
        <Tooltip arrow title={"Gå til toppen av siden"}>
          <IconButton
            onClick={goToTop}
            sx={{
              backgroundColor: theme.palette.primary.main,
              ":hover": {
                backgroundColor: theme.palette.secondary.main,
              },
            }}
          >
            <ArrowUpwardRoundedIcon sx={{ color: "white" }} />
          </IconButton>
        </Tooltip>
      )}
    </>
  );
};
