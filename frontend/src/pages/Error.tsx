import { Box, Typography } from "@mui/material";
import { SearchBar } from "../components/navbar/SearchBar";
import { useScreenBreakPoints } from "../hooks/useScreenBreakPoints";
import { useClearSearchOptions } from "../hooks/useClearSearchOptions";

/**
 * A React functional component for an error page
 *
 * Contains a logo, introductory information, and a searchbar.
 *
 * @returns A styled and responsive React functional component
 * website
 */
export const Error = () => {
    const { isScreenMinimumMedium, isScreenMinimumLarge } =
        useScreenBreakPoints();
    useClearSearchOptions();

    return (
        <Box
            sx={{
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
            }}
        >
            <img width={"70px"} src="/logo.svg" alt="SoppErTopp's Logo ikon" />
            <Box
                sx={{
                    p: "25px",
                    borderRadius: "15px",
                    mx: "auto",
                    width: isScreenMinimumLarge
                        ? "50%"
                        : isScreenMinimumMedium
                        ? "70%"
                        : "90%",
                }}
            >
                <Typography
                    variant={isScreenMinimumMedium ? "h4" : "h5"}
                    fontFamily={"Times New Roman, serif"}
                    sx={{ paddingBottom: "25px" }}
                >
                    Ops... Denne siden finnes ikke
                </Typography>
                <Typography
                    variant={isScreenMinimumMedium ? "body1" : "body2"}
                    sx={{ mb: "40px" }}
                >
                    Her har det skjedd en feil, eller du prøver å besøker en
                    side som ikke finnes. Gjør gjerne et nytt søk så prøver vi å
                    lede deg tilbake dit du ønsket.
                </Typography>
                <SearchBar />
                <Typography
                    variant="body2"
                    sx={{
                        pt: "20px",
                        pb: "10px",
                    }}
                >
                    Søk etter en spesifikk sopp, eller klikk "Se alle" for å se
                    hele katalogen
                </Typography>
            </Box>
        </Box>
    );
};
