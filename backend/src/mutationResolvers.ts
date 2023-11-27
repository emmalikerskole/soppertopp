import { PrismaClient } from "@prisma/client";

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
