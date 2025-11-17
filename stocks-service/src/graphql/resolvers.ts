import { prisma } from "../utils/prismaClient.js";

export const resolvers = {
  Query: {
    stocks: () => prisma.stock.findMany(),
    stock: (_: any, { symbol }: { symbol: string }) =>
      prisma.stock.findUnique({ where: { symbol }, include: { prices: true } })
  }
};
