import { gql } from "@apollo/client";

export interface GetFungiSpeciesReturnData {
  getFungiOfSpecies: {
    genus: string;
  }[];
}

export const GET_FUNGI_SPECIES = gql`
  query GetFungiSpecies {
    getFungiSpecies {
      genus
    }
  }
`;
export interface GetFungiForListReturnData {
  getFungiForList: {
    id: number;
    name: string;
    latinName: string;
    riskLevel: string;
  }[];
}

export const GET_FUNGI_FOR_LIST = gql`
  query GetFungiForList($search: String, $genus: [String], $first: Int, $offset: Int, $orderBy: String, $order: String) {
    getFungiForList(search: $search, genus: $genus, first: $first, offset: $offset, orderBy: $orderBy, order: $order) {
      id
      name
      latinName
      riskLevel
    }
  }
`;

export interface GetFungusReturnData {
  getFungusBasedOnId: {
    id: number;
    fungusId: number;
    name: string;
    latinName: string;
    division: string;
    class: string;
    order: string;
    family: string;
    genus: string;
    subgenus: string;
    riskLevel: string;
    description: string;
    characteristics: string;
    habitatAndPrevalence: string;
    similarSpecies: string;
  };
}

export const GET_FUNGUS = gql`
  query GetFungusBasedOnId($id: Int) {
    getFungusBasedOnId(id: $id) {
      id
      name
      latinName
      division
      class
      order
      family
      genus
      subgenus
      riskLevel
      description
      characteristics
      habitatAndPrevalence
      similarSpecies
    }
  }
`;
