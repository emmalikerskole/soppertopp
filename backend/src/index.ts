import { ApolloServer } from "@apollo/server";
import { startStandaloneServer } from "@apollo/server/standalone";
import typeDefs from "./schema.mjs";
import {
  getFungusBasedOnIdResolver,
  getFungiSpeciesResolver,
  getFungiForListResolver,
  getObservationsOfFungiIdResolver,
  getObservationBasedOnIdResolver,
} from "./queryResolvers";
import {
  addFungusSpeciesResolver,
  addObservationResolver,
  deleteFungusSpeciesResolver,
} from "./mutationResolvers";

const resolvers = {
  Query: {
    getFungusBasedOnId: getFungusBasedOnIdResolver,
    getFungiSpecies: getFungiSpeciesResolver,
    getFungiForList: getFungiForListResolver,
    getObservationsOfFungiId: getObservationsOfFungiIdResolver,
    getObservationBasedOnId: getObservationBasedOnIdResolver,
  },
  Mutation: {
    addFungusSpecies: addFungusSpeciesResolver,
    addObservation: addObservationResolver,
    deleteFungusSpecies: deleteFungusSpeciesResolver,
  },
};

const server = new ApolloServer({
  typeDefs,
  resolvers,
});

const { url } = await startStandaloneServer(server, {
  listen: { port: 4000 },
});

console.log(`GraphQl Server ready at: ${url}`);
