import useMediaQuery from "@mui/material/useMediaQuery";

export const useScreenBreakPoints = () => {
  const isScreenMinimumSmall = useMediaQuery("(min-width:640px)");
  const isScreenMinimumMedium = useMediaQuery("(min-width:768px)");
  const isScreenMinimumLarge = useMediaQuery("(min-width:1024px)");
  const isScreenMinimumXL = useMediaQuery("(min-width:1280px)");
  const isScreenMinimumXXL = useMediaQuery("(min-width:1536px)");

  return {
    isScreenMinimumSmall: isScreenMinimumSmall,
    isScreenMinimumMedium: isScreenMinimumMedium,
    isScreenMinimumLarge: isScreenMinimumLarge,
    isScreenMinimumXL: isScreenMinimumXL,
    isScreenMinimumXXL: isScreenMinimumXXL,
  };
};
