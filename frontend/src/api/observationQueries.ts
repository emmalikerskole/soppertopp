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

export interface GetObservationReturnData {
  getObservationBasedOnId: {
    id: number;
    observerName: string;
    description: string;
    date: string;
    lat: number;
    long: number;
  };
}

export const GET_OBSERVATION = gql`
  query GetObservationBasedOnId($id: Int) {
    getObservationBasedOnId(id: $id) {
      id
      observerName
      description
      date
      lat
      long
    }
  }
`;

export interface ObservationFromListData {
  id: number;
  observerName: string;
  date: string;
}

export interface GetObserVationsForListReturnData {
  getFungiForList: {
    observations: ObservationFromListData[];
    matches: number;
  };
}

export const GET_OBSERVATIONS_FOR_LIST = gql`
  query GetObservationsForList(
    $fungusId: Int
    $first: Int
    $offset: Int
    $order: String
  ) {
    getObservationsOfFungiId(
      fungusId: $fungusId
      first: $first
      offset: $offset
      order: $order
    ) {
      observations {
        id
        observerName
        date
      }
      matches
    }
  }
`;

export interface GetObservationsForMapReturnData {
  getObservationsOfFungiId: {
    id: number;
    observerName: string;
    date: string;
    lat: number;
    long: number;
  }[];
}

export const GET_OBSERVATIONS_FOR_MAP = gql`
  query GetObservationsOfFungiId($fungusId: Int) {
    getObservationsOfFungiId(fungusId: $fungusId) {
      id
      observerName
      date
      lat
      long
    }
  }
`;
