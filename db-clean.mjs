import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();
const units = await prisma.orgUnit.deleteMany({ where: { name: { startsWith: "QA UNIDAD " } } });
const cats = await prisma.orgCategory.deleteMany({ where: { name: { startsWith: "QA Categoría " } } });
console.log({ units: units.count, categories: cats.count });
await prisma.$disconnect();
