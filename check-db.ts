import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  // Check categories
  const categories = await prisma.orgCategory.findMany();
  console.log('Categories:', JSON.stringify(categories, null, 2));

  // Check units
  const units = await prisma.orgUnit.findMany({
    include: { category: true }
  });
  console.log('\nUnits:', JSON.stringify(units, null, 2));
}

main()
  .catch(e => console.error(e))
  .finally(() => prisma.$disconnect());