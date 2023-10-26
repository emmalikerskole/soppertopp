import * as React from 'react';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import Divider from '@mui/material/Divider';
import ListItemText from '@mui/material/ListItemText';
import Typography from '@mui/material/Typography';
import { ListItemIcon } from '@mui/material';

/**
 * A React functional component for a list of the different risk levels of fungi. 
 * Displays the risk level icon and a description of the risk level.
 * 
 * @returns A React functional component 
 */
export default function RiskLevelList() {
  return (
    <List sx={{ width: '100%', bgcolor: 'background.paper', overflowY: "scroll"}}>
      <ListItem alignItems="flex-start">
        <ListItemIcon>
          <img
            src={"src/icons/risk_EX_base.png"}
            height={45}
            width={45}
            alt="Risiko-kategori"
          />
        </ListItemIcon>
        <ListItemText
          primary="Utryddet"
          secondary={
            <React.Fragment>
              <Typography
                component="span"
                variant="body2"
                color="text.primary"
              >
               (Extinct)
              </Typography>
              {" : Arten har opphørt å eksistere."}
            </React.Fragment>
          }
        />
      </ListItem>
      <Divider variant="inset" component="li" />
      <ListItem alignItems="flex-start">
        <ListItemIcon>
          <img
            src={"src/icons/risk_EW_base.png"}
            height={45}
            width={45}
            alt="Risiko-kategori"
          />
        </ListItemIcon>
        <ListItemText
          primary="Utryddet i vill tilstand"
          secondary={
            <React.Fragment>
              <Typography
                component="span"
                variant="body2"
                color="text.primary"
              >
                (Extinct in the wild)
              </Typography>
              {" : Brukes om arter som er antatt å være utryddet i vill tilstand, men som fortsatt overlever i fangenskap."}
            </React.Fragment>
          }
        />
      </ListItem>
      <Divider variant="inset" component="li" />
      <ListItem alignItems="flex-start">
        <ListItemIcon>
          <img
            src={"src/icons/risk_CR_base.png"}
            height={45}
            width={45}
            alt="Risiko-kategori"
          />
        </ListItemIcon>
        <ListItemText
          primary="Kritisk truet"
          secondary={
            <React.Fragment>
              <Typography
                component="span"
                variant="body2"
                color="text.primary"
              >
                (Critically Endangered)
              </Typography>
              {" : Arter som er direkte truet og som har 50 % risiko for å dø ut fra 10 til 100 år fram i tid."}
            </React.Fragment>
          }
        />
      </ListItem>
      <Divider variant="inset" component="li" />
      <ListItem alignItems="flex-start">
        <ListItemIcon>
          <img
            src={"src/icons/risk_EN_base.png"}
            height={45}
            width={45}
            alt="Risiko-kategori"
          />
        </ListItemIcon>
        <ListItemText
          primary="Sterkt truet"
          secondary={
            <React.Fragment>
              <Typography
                component="span"
                variant="body2"
                color="text.primary"
              >
                (Endangered)
              </Typography>
              {" : Arter som har høy risiko for å dø ut, nærmere bestemt 20 % risiko for å dø ut fra 20 til 100 år fram i tid."}
            </React.Fragment>
          }
        />
      </ListItem>
      <Divider variant="inset" component="li" />
      <ListItem alignItems="flex-start">
        <ListItemIcon>
          <img
            src={"src/icons/risk_VU_base.png"}
            height={45}
            width={45}
            alt="Risiko-kategori"
          />
        </ListItemIcon>
        <ListItemText
          primary="Sårbar"
          secondary={
            <React.Fragment>
              <Typography
                
                component="span"
                variant="body2"
                color="text.primary"
              >
                (Vulnerable)
              </Typography>
              {" : Arter som er truet og har 10 % risiko for å dø ut innen 100 år."}
            </React.Fragment>
          }
        />
      </ListItem>
      <Divider variant="inset" component="li" />
      <ListItem alignItems="flex-start">
        <ListItemIcon>
          <img
            src={"src/icons/risk_NT_base.png"}
            height={45}
            width={45}
            alt="Risiko-kategori"
          />
        </ListItemIcon>
        <ListItemText
          primary="Nær truet"
          secondary={
            <React.Fragment>
              <Typography
                component="span"
                variant="body2"
                color="text.primary"
              >
                (Near Threatened)
              </Typography>
              {" : Hensynskrevende arter som ikke tilhører kategori CR, EN eller VU, men som på grunn av tilbakegang krever spesielle hensyn og tiltak. I Norge har disse artene 5 % sannsynlighet for å dø ut innen 100 år."}
            </React.Fragment>
          }
        />
      </ListItem>
      <Divider variant="inset" component="li" />
      <ListItem alignItems="flex-start">
        <ListItemIcon>
          <img
            src={"src/icons/risk_LC_base.png"}
            height={45}
            width={45}
            alt="Risiko-kategori"
          />
        </ListItemIcon>
        <ListItemText
          primary="Livskraftig"
          secondary={
            <React.Fragment>
              <Typography
                component="span"
                variant="body2"
                color="text.primary"
              >
                (Least concern)
              </Typography>
              {" : Dette er arter som ikke er direkte truet."}
            </React.Fragment>
          }
        />
      </ListItem>
      <Divider variant="inset" component="li" />
      <ListItem alignItems="flex-start">
        <ListItemIcon>
          <img
            src={"src/icons/risk_DD_base.png"}
            height={45}
            width={45}
            alt="Risiko-kategori"
          />
        </ListItemIcon>
        <ListItemText
          primary="Mangelfullt datagrunnlag"
          secondary={
            <React.Fragment>
              <Typography
                component="span"
                variant="body2"
                color="text.primary"
              >
                (Data deficient)
              </Typography>
              {" : I denne kategorien havner arter som mangler nødvendig informasjon til å vurdere trusselbildet. Som oftest er dette arter som allikevel ville havnet på rødlista, dersom kunnskapen om dem var tilstrekkelig."}
            </React.Fragment>
          }
        />
      </ListItem>
      <Divider variant="inset" component="li" />
      <ListItem alignItems="flex-start">
        <ListItemIcon>
          <img
            src={"src/icons/risk_NE_base.png"}
            height={45}
            width={45}
            alt="Risiko-kategori"
          />
        </ListItemIcon>
        <ListItemText
          primary="Ikke evaluert"
          secondary={
            <React.Fragment>
              <Typography

                component="span"
                variant="body2"
                color="text.primary"
              >
                (Not evaluated)
              </Typography>
              {" : Arten har av ukjente årsaker ikke blitt evaluert/vurdert. Det kan være flere årsaker til dette, for eksempel at arten er relativt nyoppdaget og derfor mangler anerkjennelse som egen art av IUCN eller den er utdødd for så lenge siden at den ikke er interessant å kategorisere."}
            </React.Fragment>
          }
        />
      </ListItem>
    </List>
  );
}