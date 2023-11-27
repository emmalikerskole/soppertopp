/**
 * Tests adding new observation
 */
describe("Add new observation", () => {
  it("Add new observation", () => {
    cy.visit("http://localhost:5173/project2#/fungi/1");
    cy.get('[data-testid="AddIcon"]').click(); // clicks on new observation button
    cy.get(".MuiInputAdornment-root > .MuiButtonBase-root").click();
    cy.get('[data-timestamp="1699484400000"]').click(); // clicks date 09/11/2023
    cy.get("#navn").type("Randi Berg");
    cy.get("#beskrivelse").type("Denne er god i suppe, fant den i hagen :3");
    // Tries to submit without picking a place on the map:
    cy.get(
      ".css-1cqcnnz-MuiDialogContent-root > .MuiBox-root > .MuiButtonBase-root",
    ).click();
    // Checks if this returns error message "* Vennligst velg et observasjonssted i Norge eller Svalbard:"
    cy.contains(
      ".MuiDialogContentText-root",
      "* Vennligst velg et observasjonssted i Norge eller Svalbard:",
    );
    // Sets location to current location
    cy.get(".css-1vdcpup > .MuiBox-root > .MuiButtonBase-root").click();
    cy.get(
      ".css-1cqcnnz-MuiDialogContent-root > .MuiBox-root > .MuiButtonBase-root",
    ).click();
    // Checks that the most recent observations is from Randi Berg on 09.11.2023
    cy.contains(":nth-child(1)", "Randi Berg");
    cy.contains(":nth-child(1)", "09.11.2023");
  });
});