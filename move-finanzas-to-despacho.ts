import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  // First, check if "despacho" category exists
  let despachoCategory = await prisma.orgCategory.findUnique({
    where: { slug: 'despacho' }
  });

  if (!despachoCategory) {
    // Create the "despacho" category
    despachoCategory = await prisma.orgCategory.create({
      data: {
        slug: 'despacho',
        name: 'Despacho Municipal',
        description: 'Despacho del Alcalde y equipo de gabinete directo.',
        color: '#dc2626',
        sortOrder: 5,
      }
    });
    console.log('Created Despacho Municipal category:', despachoCategory.id);
  } else {
    console.log('Despacho Municipal category already exists:', despachoCategory.id);
  }

  // Find the "SECRETARÍA MUNICIPAL DE ADMINISTRACIÓN Y FINANZAS" unit
  const finanzasUnit = await prisma.orgUnit.findUnique({
    where: { name: 'SECRETARÍA MUNICIPAL DE ADMINISTRACIÓN Y FINANZAS' }
  });

  if (!finanzasUnit) {
    console.log('Unit not found!');
    return;
  }

  console.log('Current unit:', finanzasUnit.name);
  console.log('Current categoryId:', finanzasUnit.categoryId);

  // Update the unit to belong to "despacho" category
  const updated = await prisma.orgUnit.update({
    where: { id: finanzasUnit.id },
    data: { categoryId: despachoCategory.id }
  });

  console.log('Updated unit:', updated.name);
  console.log('New categoryId:', updated.categoryId);

  // Verify the change
  const units = await prisma.orgUnit.findMany({
    include: { category: true },
    orderBy: [{ category: { sortOrder: 'asc' } }, { sortOrder: 'asc' }, { name: 'asc' }]
  });

  console.log('\nAll units after update:');
  for (const u of units) {
    console.log(`  ${u.name} -> ${u.category?.name || 'Sin categoría'} (sortOrder: ${u.sortOrder})`);
  }
}

main()
  .catch(e => console.error(e))
  .finally(() => prisma.$disconnect());