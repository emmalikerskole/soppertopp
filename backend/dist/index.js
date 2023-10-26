import { ApolloServer } from '@apollo/server';
import { startStandaloneServer } from '@apollo/server/standalone';
import { PrismaClient } from '@prisma/client';
import typeDefs from './schema.mjs';
const prisma = new PrismaClient();
const resolvers = {
    Query: {
        fungi: () => {
            return prisma.fungi.findMany();
        },
        fungus: (parent, args) => {
            return prisma.fungi.findMany({
                where: {
                    name: args.name,
                }
            });
        }
    },
    Mutation: {
        addFungus: (parent, args) => {
            return prisma.fungi.create({
                data: {
                    name: args.name,
                    description: args.description,
                    latinName: args.latinName,
                }
            });
        },
        deleteFungus: (parent, args) => {
            return prisma.fungi.delete({
                where: {
                    id: args.id,
                }
            });
        }
    }
};
const server = new ApolloServer({
    typeDefs,
    resolvers,
});
const { url } = await startStandaloneServer(server, {
    listen: { port: 4000 },
});
console.log(`GraphQl Server ready at: ${url}`);
