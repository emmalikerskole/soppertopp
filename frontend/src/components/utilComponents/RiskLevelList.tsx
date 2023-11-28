import * as React from "react";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import Divider from "@mui/material/Divider";
import ListItemText from "@mui/material/ListItemText";
import Typography from "@mui/material/Typography";
import { ListItemIcon } from "@mui/material";
import { riskLevels } from "../../utils/riskLevels.ts";
/**
 * A React functional component for a list of the different risk levels of fungi.
 * Displays the risk level icon and a description of the risk level.
 *
 * @returns A React functional component
 */
export const RiskLevelList = () => {
    return (
        <List
            sx={{
                width: "100%",
                bgcolor: "background.paper",
                overflowY: "scroll",
                pl: 1,
                pr: 3,
            }}
        >
            {riskLevels.map((level) => (
                <React.Fragment key={level.code}>
                    <ListItem alignItems="flex-start">
                        <ListItemIcon>
                            <img
                                src={level.icon}
                                height={45}
                                width={45}
                                alt={"Ikon for risikonivå: " + level.code}
                            />
                        </ListItemIcon>
                        <ListItemText
                            primary={
                                level.code + ", " + level.fullFormNorwegian
                            }
                            secondary={
                                <React.Fragment>
                                    <Typography
                                        component="span"
                                        variant="body2"
                                        color="textPrimary"
                                    >
                                        {`(${level.fullFormEnglish})`}
                                    </Typography>
                                    {` : ${level.description}`}
                                </React.Fragment>
                            }
                        />
                    </ListItem>
                    <Divider variant="inset" component="li" />
                </React.Fragment>
            ))}
        </List>
    );
};
