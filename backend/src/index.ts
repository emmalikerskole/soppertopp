import { ApolloServer } from "@apollo/server";
import { startStandaloneServer } from "@apollo/server/standalone";
import { PrismaClient } from "@prisma/client";
import typeDefs from "./schema.mjs";

const prisma = new PrismaClient();

interface FungusSpeciesMutationArgs {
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
}

interface ObservationMutationArgs {
  fungusId: number;
  observerName: string;
  description: string;
  date: string;
  lat: number;
  long: number;
}

interface GetFungusSpeciesWithNameArgs {
  name: string;
}

interface GetObservationsOfFungiIdArgs {
  fungusId: number;
  first?: number;
  offset?: number; 
  order?: 'asc' | 'desc';
}


interface GetObservationBasedOnIdArgs {
  id: number;
}

interface DeleteFungusSpeciesArgs {
  id: number;
}

const resolvers = {
  Query: {
    getAllFungusSpecies: () => {
      return prisma.fungusSpecies.findMany();
    },
    getFungusSpeciesWithName: (
      parent: any,
      args: GetFungusSpeciesWithNameArgs
    ) => {
      return prisma.fungusSpecies.findMany({
        where: {
          name: args.name,
        },
      });
    },
    getObservationsOfFungiId: async (
      parent: any,
      args: GetObservationsOfFungiIdArgs
    ) => {
      const { fungusId, first, offset, order } = args;

      const observations = await prisma.observation.findMany({
        where: {
          fungusId,
        },
        orderBy: {
          date: order || 'desc', // Default to ascending order if not specified
        },
        skip: offset || 0,
        take: first,
      });
      return observations;
    },
    getObservationBasedOnId: (
      parent: any,
      args: GetObservationBasedOnIdArgs
    ) => {
      return prisma.observation.findFirst({
        where: {
          id: args.id,
        },
      });
    },
  },
  Mutation: {
    addFungusSpecies: (parent: any, args: FungusSpeciesMutationArgs) => {
      return prisma.fungusSpecies.create({
        data: {
          name: args.name,
          latinName: args.latinName,
          division: args.division,
          class: args.class,
          order: args.order,
          family: args.family,
          genus: args.genus,
          subgenus: args.subgenus,
          riskLevel: args.riskLevel,
          description: args.description,
          characteristics: args.characteristics,
          habitatAndPrevalence: args.habitatAndPrevalence,
          similarSpecies: args.similarSpecies,
        },
      });
    },
    addObservation: (parent: any, args: ObservationMutationArgs) => {
      return prisma.observation.create({
        data: {
          fungusId: args.fungusId,
          observerName: args.observerName,
          description: args.description,
          date: args.date,
          lat: args.lat,
          long: args.long,
        },
      });
    },
    deleteFungusSpecies: (parent: any, args: DeleteFungusSpeciesArgs) => {
      return prisma.fungusSpecies.delete({
        where: {
          id: args.id,
        },
      });
    },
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
