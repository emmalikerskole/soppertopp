import { ApolloServer } from "@apollo/server";
import { startStandaloneServer } from "@apollo/server/standalone";
import typeDefs from "./schema.mjs";

import { FungusSpecies, PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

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

export const getFungusBasedOnIdResolver = (
    parent: unknown,
    args: GetFungusBasedOnIdArgs
) => {
    return prisma.fungusSpecies.findFirst({
        where: {
            id: args.id,
        },
    });
};

export const getFungiSpeciesResolver = () => {
    return prisma.fungusSpecies.findMany();
};

export const getFungiForListResolver = async (
    parent: unknown,
    args: GetFungiForListArgs
) => {
    const { search, genus, riskLevel, first, offset, orderBy, order } = args;
    // Create a where condition object to be used in the query
    const whereCondition: {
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
            },
        ];
    } = {};
    // Genus filtering
    if (genus && genus[0] && genus[0].length > 0) {
        whereCondition.genus = {
            in: genus,
        };
    }
    // Risk level filtering
    let updatedRiskLevel = riskLevel || [];
    if (riskLevel && riskLevel[0] && riskLevel[0].length > 0) {
        // Append empty string if "NE" is present in riskLevel as fungi with no risk level share the same risk level as "NE"
        updatedRiskLevel = riskLevel.includes("NE")
            ? [...riskLevel, ""]
            : riskLevel;
        whereCondition.riskLevel = {
            in: updatedRiskLevel,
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
    if (totalCount === 0) {
        return { fungiList: [], matches: 0 };
    }
    // Retrieve and return the records
    // If ordering by risk level, records must be fetched in batches to ensure correct ordering
    if (orderBy === "riskLevel") {
        const fungusSpecies: FungusSpecies[] = [];
        let remainingToFetch = first;
        const riskLevelOrder = [
            "EX",
            "EW",
            "CR",
            "EN",
            "VU",
            "NT",
            "LC",
            "DD",
            "NE",
            "",
        ];
        // If no risk levels are specified, fetch all risk levels
        let filteredRiskLevels =
            updatedRiskLevel.length > 0 ? updatedRiskLevel : riskLevelOrder;
        // Apply risk level ordering direction
        filteredRiskLevels = filteredRiskLevels.sort((a, b) => {
            if (order === "desc") {
                return riskLevelOrder.indexOf(a) - riskLevelOrder.indexOf(b);
            } else {
                return riskLevelOrder.indexOf(b) - riskLevelOrder.indexOf(a);
            }
        });
        // Initialize offset shared between risk levels
        let offsetRiskLevel = offset || 0;
        for (const level of filteredRiskLevels) {
            // Stop fetching once enough records have been retrieved
            if (remainingToFetch <= 0) {
                break;
            }
            // Count the number of matches for the current risk level
            const matchCount = await prisma.fungusSpecies.count({
                where: {
                    ...whereCondition,
                    riskLevel: {
                        in: [level],
                    },
                },
            });
            // Skip to next risk level if offset is greater than or equal to match count or if there are no matches
            if (matchCount <= offsetRiskLevel || matchCount === 0) {
                offsetRiskLevel -= matchCount;
                continue;
            }
            // Fetch records for the current risk level
            const foundSpecies = await prisma.fungusSpecies.findMany({
                where: {
                    ...whereCondition,
                    riskLevel: {
                        in: [level],
                    },
                },
                skip: offsetRiskLevel,
                take: remainingToFetch,
            });
            // Add fetched records to the list of records to return
            fungusSpecies.push(...foundSpecies);
            // Update remaining records to fetch
            remainingToFetch -= foundSpecies.length;
            // Update offset to account for records that were fetched
            offsetRiskLevel =
                offsetRiskLevel + foundSpecies.length - matchCount;
        }
        return { fungiList: fungusSpecies, matches: totalCount };
    } else {
        // If not ordering by risk level, fetch all records at once
        const fungusSpecies = await prisma.fungusSpecies.findMany({
            where: whereCondition,
            orderBy: orderBy && order ? { [orderBy]: order } : undefined,
            skip: offset || 0,
            take: first,
        });
        return { fungiList: fungusSpecies, matches: totalCount };
    }
};

export const getObservationsOfFungiIdResolver = async (
    parent: unknown,
    args: GetObservationsOfFungiIdArgs
) => {
    const { fungusId, first, offset, order } = args;

    const observations = await prisma.observation.findMany({
        where: {
            fungusId,
        },
        orderBy: {
            date: order || "desc",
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
};

export const getObservationBasedOnIdResolver = (
    parent: unknown,
    args: GetObservationBasedOnIdArgs
) => {
    return prisma.observation.findFirst({
        where: {
            id: args.id,
        },
    });
};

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

interface DeleteFungusSpeciesArgs {
    id: number;
}

export const addFungusSpeciesResolver = (
    parent: unknown,
    args: FungusSpeciesMutationArgs
) => {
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
};

export const addObservationResolver = (
    parent: unknown,
    args: ObservationMutationArgs
) => {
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
};

export const deleteFungusSpeciesResolver = (
    parent: unknown,
    args: DeleteFungusSpeciesArgs
) => {
    return prisma.fungusSpecies.delete({
        where: {
            id: args.id,
        },
    });
};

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
