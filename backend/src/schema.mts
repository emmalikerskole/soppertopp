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

type FungiListResponse {
    fungiList: [Fungus]
    matches: Int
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

type Observations {
    observations: [Observation]
    matches: Int
}

type Query {
    getFungiSpecies: [String]
    getFungiForList(search: String, genus: [String], riskLevel: [String], first: Int, offset: Int, orderBy: String, order: String): FungiListResponse
    getFungusBasedOnId(id: Int): Fungus
    getObservationsOfFungiId(fungusId: Int, first: Int, offset: Int, order: String): Observations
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
