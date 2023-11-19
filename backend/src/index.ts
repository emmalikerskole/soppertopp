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

interface GetFungusBasedOnIdArgs {
  id: number;
}

interface GetFungiForListArgs {
  search?: string;
  genus?: string[];
  riskLevel?: string[];
  first?: number;
  offset?: number;
  orderBy?: string;
  order?: "asc" | "desc";
}

interface GetObservationsOfFungiIdArgs {
  fungusId: number;
  first?: number;
  offset?: number;
  order?: "asc" | "desc";
}

interface GetObservationBasedOnIdArgs {
  id: number;
}

interface DeleteFungusSpeciesArgs {
  id: number;
}

const resolvers = {
  Query: {
    getFungusBasedOnId: (parent: unknown, args: GetFungusBasedOnIdArgs) => {
      return prisma.fungusSpecies.findFirst({
        where: {
          id: args.id,
        },
      });
    },
    getFungiSpecies: () => {
      return prisma.fungusSpecies.findMany();
    },
    getFungiForList: async (parent: unknown, args: GetFungiForListArgs) => {
      const { search, genus, riskLevel, first, offset, orderBy, order } = args;
      // Create a where condition object
      let whereCondition: {
        genus?: {
          in: string[];
        };
        riskLevel?: {
          in: string[];
        };
        OR?: [
          {
            name?: {
              contains: string;
            };
          },
          {
            latinName?: {
              contains: string;
            };
          }
        ];
      } = {};
      // Genus filtering
      if (genus && genus[0] && genus[0].length > 0) {
        whereCondition.genus = {
          in: genus,
        };
      }
      // Risk level filtering
      if (riskLevel && riskLevel[0] && riskLevel[0].length > 0) {
        whereCondition.riskLevel = {
          in: riskLevel,
        };
      }
      // Text search filtering
      if (search && search.length > 0) {
        whereCondition.OR = [
          {
            name: {
              contains: search,
            },
          },
          {
            latinName: {
              contains: search,
            },
          },
        ];
      }
      // Count the total number of matches
      const totalCount = await prisma.fungusSpecies.count({
        where: whereCondition,
      });
      // Retrieve the records
      const fungusSpecies = await prisma.fungusSpecies.findMany({
        where: whereCondition,
        orderBy: orderBy && order ? { [orderBy]: order } : undefined,
        skip: offset || 0,
        take: first,
      });
      // Return the records and the total count of matches
      return { fungiList: fungusSpecies, matches: totalCount };
    },

    getObservationsOfFungiId: async (
      parent: unknown,
      args: GetObservationsOfFungiIdArgs
    ) => {
      const { fungusId, first, offset, order } = args;

      const observations = await prisma.observation.findMany({
        where: {
          fungusId,
        },
        orderBy: {
          date: order || "desc", // Default to ascending order if not specified
        },
        skip: offset || 0,
        take: first,
      });

      // Count the total number of matches
      const totalCount = await prisma.observation.count({
        where: {
          fungusId,
        },
      });
      return { observations: observations, matches: totalCount };
    },
    getObservationBasedOnId: (
      parent: unknown,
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
    addFungusSpecies: (parent: unknown, args: FungusSpeciesMutationArgs) => {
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
    addObservation: (parent: unknown, args: ObservationMutationArgs) => {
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
    deleteFungusSpecies: (parent: unknown, args: DeleteFungusSpeciesArgs) => {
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
