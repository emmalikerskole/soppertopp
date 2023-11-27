import { vi, test, expect, describe } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import { RecoilRoot } from "recoil";
import { RecoilObserver } from "./RecoilObserver";
import React from "react";
import { NewObservationForm } from "../src/components/observationForm/NewObservationForm";
import {
  observerNameInputState,
  observationDateInputState,
  descriptionInputState,
} from "../src/states/observationInputState";
import { MockedProvider } from "@apollo/client/testing";
import userEvent from "@testing-library/user-event";
import dayjs from "dayjs";
import { ADD_OBSERVATION } from "../src/api/observationQueries";

describe("Tests components related to uploading a new observation", () => {
  const onDateInputChange = vi.fn();
  const onNameInputChange = vi.fn();
  const onDescriptionInputChange = vi.fn();

  let displayVisible = true;

  const setDisplayVisibleState = (set: boolean) => {
    displayVisible = set;
  };

  const mocks = [
    {
      request: {
        query: ADD_OBSERVATION,
        variables: {
          date: "2023.07.28",
          description: "Dette er en sopp",
          fungusId: 428,
          lat: 63,
          long: 10,
          observerName: "Kornelius",
        },
      },
      result: {
        data: {
          addObservation: {
            id: 15,
          },
        },
      },
    },
  ];

  const toRender = (
    <MockedProvider mocks={mocks} addTypename={false}>
      <RecoilRoot>
        <RecoilObserver
          node={observationDateInputState}
          onChange={onDateInputChange}
        />
        <RecoilObserver
          node={observerNameInputState}
          onChange={onNameInputChange}
        />
        <RecoilObserver
          node={descriptionInputState}
          onChange={onDescriptionInputChange}
        />
        <NewObservationForm
          fungusId={428}
          fungusName={"Kantarell"}
          displayVisible={displayVisible}
          setDisplayVisible={setDisplayVisibleState}
        />
      </RecoilRoot>
    </MockedProvider>
  );

  test("Testing if elements are rendered", async () => {
    render(toRender);

    expect(
      screen.getByText("Last opp ny observasjon av Kantarell"),
    ).toBeDefined();
    expect(
      screen.getByText("* Velg dato observasjonen ble gjort:"),
    ).toBeDefined();
    expect(screen.getByPlaceholderText("DD/MM/YYYY")).toBeDefined();
    expect(screen.getByLabelText("* Ditt navn")).toBeDefined();
    expect(screen.getByLabelText("* Beskrivelse")).toBeDefined();
    expect(
      screen.getByText("Last opp et .jpg bilde (valgfritt)"),
    ).toBeDefined();
    expect(
      screen.getByText(
        "* Trykk på stedet du gjorde observasjonen, eller skriv inn koordinatene manuelt:",
      ),
    ).toBeDefined();
    expect(
      screen.getByTitle("A JavaScript library for interactive maps"),
    ).toBeDefined();
    expect(screen.getByText("+")).toBeDefined();
    expect(screen.getByText("−")).toBeDefined();
    expect(screen.getByText("Send inn")).toBeDefined();
    expect(screen.getByTestId("MyLocationIcon")).toBeDefined();
  });

  test("Testing that date input field can be altered and that the state is set", async () => {
    render(toRender);

    const dateInputField = screen.getByPlaceholderText(
      "DD/MM/YYYY",
    ) as HTMLInputElement;
    userEvent.type(dateInputField, "28/07/2023");
    await waitFor(() => {
      expect(dateInputField.value).toBe("28/07/2023");
      expect(onDateInputChange).toHaveBeenCalledWith(null);
      expect(onDateInputChange).toHaveBeenCalledWith(dayjs("2023-07-28"));
    });
  });

  test("Testing that name input field can be altered and that the state is set", async () => {
    render(toRender);

    const nameInputField = screen.getByLabelText(
      "* Ditt navn",
    ) as HTMLInputElement;
    userEvent.type(nameInputField, "Kornelius");
    await waitFor(() => {
      expect(nameInputField.value).toBe("Kornelius");
      expect(onNameInputChange).toHaveBeenCalledWith("");
      expect(onNameInputChange).toHaveBeenCalledWith("Kornelius");
    });
  });

  test("Testing that description input field can be altered and that the state is set", async () => {
    render(toRender);

    const descriptionInputField = screen.getByLabelText(
      "* Beskrivelse",
    ) as HTMLInputElement;
    userEvent.type(descriptionInputField, "Dette er en sopp");
    await waitFor(() => {
      expect(descriptionInputField.value).toBe("Dette er en sopp");
      expect(onDescriptionInputChange).toHaveBeenCalledWith("");
      expect(onDescriptionInputChange).toHaveBeenCalledWith("Dette er en sopp");
    });
  });

  test("Testing date input error message", async () => {
    render(toRender);

    expect(screen.queryByText("Vennligst velg en gyldig dato")).toBeNull();
    const sendButton = screen.getByText("Send inn") as HTMLButtonElement;
    userEvent.click(sendButton);
    await waitFor(() => {
      expect(screen.getByText("Vennligst velg en gyldig dato")).toBeDefined();
    });
    const dateInputField = screen.getByPlaceholderText(
      "DD/MM/YYYY",
    ) as HTMLInputElement;
    userEvent.type(dateInputField, "28/07/2023");
    await waitFor(() => {
      expect(screen.queryByText("Vennligst velg en gyldig dato")).toBeNull();
    });
  });

  test("Testing name input error message", async () => {
    render(toRender);

    expect(screen.queryByText("Vennligst fyll inn ditt navn")).toBeNull();
    const sendButton = screen.getByText("Send inn") as HTMLButtonElement;
    userEvent.click(sendButton);
    await waitFor(() => {
      expect(screen.getByText("Vennligst fyll inn ditt navn")).toBeDefined();
    });
    const nameInputField = screen.getByLabelText(
      "* Ditt navn",
    ) as HTMLInputElement;
    userEvent.type(nameInputField, "Kornelius");
    await waitFor(() => {
      expect(screen.queryByText("Vennligst fyll inn ditt navn")).toBeNull();
    });
  });

  test("Testing description input error message", async () => {
    render(toRender);

    expect(screen.queryByText("Vennligst fyll inn en beskrivelse")).toBeNull();
    const sendButton = screen.getByText("Send inn") as HTMLButtonElement;
    userEvent.click(sendButton);
    await waitFor(() => {
      expect(
        screen.getByText("Vennligst fyll inn en beskrivelse"),
      ).toBeDefined();
    });
    const descriptionInputField = screen.getByLabelText(
      "* Beskrivelse",
    ) as HTMLInputElement;
    userEvent.type(descriptionInputField, "Dette er en sopp");
    await waitFor(() => {
      expect(
        screen.queryByText("Vennligst fyll inn en beskrivelse"),
      ).toBeNull();
    });
  });

  test("Testing location input error message", async () => {
    render(toRender);

    const confirmManualCoordinatesButton = screen.getByText(
      "Bekreft koordinater",
    ) as HTMLButtonElement;
    userEvent.click(confirmManualCoordinatesButton);
    await waitFor(() => {
      expect(
        screen.getByText(
          'Vennligst fyll inn koordinater riktig (eks: "63.4/10.4")',
        ),
      ).toBeDefined();
    });
    const manualCoordinatesField = screen.getByPlaceholderText(
      "breddegrad/lengdegrad",
    ) as HTMLInputElement;
    userEvent.type(manualCoordinatesField, "63/10");
    await waitFor(() => {
      expect(
        screen.queryByText(
          'Vennligst fyll inn koordinater riktig (eks: "63.4/10.4")',
        ),
      ).toBeNull();
    });
  });

  test("Testing submitting data", async () => {
    render(toRender);

    const dateInputField = screen.getByPlaceholderText(
      "DD/MM/YYYY",
    ) as HTMLInputElement;
    userEvent.type(dateInputField, "28/07/2023");

    const nameInputField = screen.getByLabelText(
      "* Ditt navn",
    ) as HTMLInputElement;
    userEvent.type(nameInputField, "Kornelius");

    const descriptionInputField = screen.getByLabelText(
      "* Beskrivelse",
    ) as HTMLInputElement;
    userEvent.type(descriptionInputField, "Dette er en sopp");

    const manualCoordinatesField = screen.getByPlaceholderText(
      "breddegrad/lengdegrad",
    ) as HTMLInputElement;
    userEvent.type(manualCoordinatesField, "63/10");
    const confirmManualCoordinatesButton = screen.getByText(
      "Bekreft koordinater",
    ) as HTMLButtonElement;
    userEvent.click(confirmManualCoordinatesButton);

    const sendButton = screen.getByText("Send inn") as HTMLButtonElement;
    userEvent.click(sendButton);

    await waitFor(() => {
      expect(
        screen.queryByText(
          "* Vennligst velg et observasjonssted i Norge eller Svalbard:",
        ),
      ).toBeNull();
    });
  });
});
