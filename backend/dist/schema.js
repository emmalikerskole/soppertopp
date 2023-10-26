const typeDefs = `#graphql

type Fungus {
    name: String
    family: String
    description: String
}


type Query {
    fungi: [Fungus]
}
`;
export default typeDefs;
