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

type Query {
    getAllFungusSpecies: [Fungus]
    getFungusSpeciesWithName(name: String): [Fungus]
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
    deleteFungusSpecies(id: Int): Fungus
}
`;

export default typeDefs;
