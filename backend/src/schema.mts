const typeDefs = `#graphql

type Fungus {
    id: Int!
    name: String!
    latinName: String!
    division: String!
    class: String!
    order: String!
    family: String!
    genus: String!
    subgenus: String!
    riskLevel: String!
    description: String!
    characteristics: String!
    habitatAndPrevalence: String!
    similarSpecies: String!
}

type Observation {
    id: Int!
    fungusId: Int!
    observerName: String!
    description: String!
    date: String!
    lat: Float!
    long: Float!
}

type Query {
  getAllFungusSpecies: [Fungus]
  getFungusSpeciesWithName(name: String): [Fungus]
  getObservationsOfFungiId(fungusId: Int, first: Int, offset: Int, order: String): [Observation]
  getObservationBasedOnId(id: Int): Observation
}

type Mutation {
    addFungusSpecies(
        name: String,
        latinName: String,
        division: String,
        class: String,
        order: String,
        family: String,
        genus: String,
        subgenus: String,
        riskLevel: String,
        description: String,
        characteristics: String,
        habitatAndPrevalence: String,
        similarSpecies: String
    ): Fungus
    addObservation(
        fungusId: Int,
        observerName: String,
        description: String,
        date: String,
        lat: Float,
        long: Float
    ): Observation
    deleteFungusSpecies(id: Int): Fungus
}
`;

export default typeDefs;
