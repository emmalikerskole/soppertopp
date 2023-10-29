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
    fungi: [Fungus]
    fungus(name: String): [Fungus]
}

type Mutation {
    addFungus(name: String, family: String, latinName: String): Fungus
    deleteFungus(id: Int): Fungus
}
`;

export default typeDefs;