import { gql } from "@apollo/client";

export const ADD_OBSERVATION = gql`
  mutation AddObservation(
    $fungusId: Int
    $observerName: String
    $description: String
    $date: String
    $lat: Float
    $long: Float
  ) {
    addObservation(
      fungusId: $fungusId
      observerName: $observerName
      description: $description
      date: $date
      lat: $lat
      long: $long
    ) {
      id
    }
  }
`;
