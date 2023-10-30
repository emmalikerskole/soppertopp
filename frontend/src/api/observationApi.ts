import axios from "axios";

const backendUrl = "http://localhost:4000/";

const addNewObservationQuery = `
mutation AddObservation($fungusId: Int, $observerName: String, $description: String, $date: String, $lat: Float, $long: Float) {
  addObservation(fungusId: $fungusId, observerName: $observerName, description: $description, date: $date, lat: $lat, long: $long) {
    fungusId
    observerName
    description
    date
    lat
    long
  }
}`;

interface AddNewObservationProps {
  fungusId: number;
  observerName: string;
  description: string;
  date: string;
  lat: number;
  long: number;
}

/**
 * Sends a new observation to the backend and stores it in the database.
 *
 * @param variables The attributes required for an observation. See "AddNewObservationProps" for
 * details.
 * @returns A string with the response status or an error message.
 */
export const addNewObservation = (variables: AddNewObservationProps) => {
  let returnMessage = "";
  axios
    .post(backendUrl, {
      query: addNewObservationQuery,
      variables,
    })
    .then((response) => {
      returnMessage = response.status.toString();
    })
    .catch((error) => {
      console.error("Request error:", error);
      returnMessage = error;
    });
  return returnMessage;
};
