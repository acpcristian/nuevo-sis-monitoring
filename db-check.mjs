import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();
const cats = await prisma.orgCategory.findMany({ orderBy: { sortOrder: "asc" } });
const units = await prisma.orgUnit.findMany({ orderBy: { name: "asc" } });
console.log("categories:", cats.map((c) => `${c.slug} | ${c.name}`));
console.log("units:", units.map((u) => `${u.name} | ${u.tags.join(", ")}`));
await prisma.$disconnect();
