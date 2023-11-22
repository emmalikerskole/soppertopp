import { vi, test, expect, describe } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import { RecoilRoot } from "recoil";
import { RecoilObserver } from "./RecoilObserver";
import React from "react";
import { NewObservationForm } from "../src/components/NewObservationForm";
import {
  observerNameInputState,
  observationDateInputState,
  descriptionInputState,
} from "../src/states/observationInputState";
import { MockedProvider } from "@apollo/client/testing";
import userEvent from "@testing-library/user-event";

describe("The form state should", () => {
  const onDateInputChange = vi.fn();
  const onNameInputChange = vi.fn();
  const onDescriptionInputChange = vi.fn();

  let displayVisible = true;

  const setDisplayVisibleState = (set: boolean) => {
    displayVisible = set;
  };

  const mocks = [];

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
      screen.getByText("* Trykk for å velge stedet du gjorde observasjonen:"),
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
});

/* await act(() => {
    const fileInput = document.getElementById(
      "imageInputElement",
    ) as HTMLInputElement;
    const sampleFile = new File(["000"], "sample.jpg", {
      type: "image/jpeg",
    });
    userEvent.upload(fileInput, sampleFile);
  }); */

/*  const leafletMap = document.getElementsByClassName(
    "leaflet-container leaflet-touch leaflet-retina leaflet-fade-anim leaflet-grab leaflet-touch-drag leaflet-touch-zoom",
  )[0] as HTMLDivElement;
  if (leafletMap) {
    act(() => {
      leafletMap.focus();
    });

    act(() => {
      userEvent.keyboard("{enter}");
    });
  } else {
    console.error("Leaflet map element not found");
  } */
