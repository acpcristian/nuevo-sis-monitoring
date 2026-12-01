import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const servers = await prisma.server.findMany({
    include: {
      tags: {
        include: { tag: true }
      }
    }
  });

  console.log('Total servers:', servers.length);
  for (const s of servers) {
    console.log(`Server: ${s.name} (${s.ipAddress})`);
    console.log('  Tags:', s.tags.map(t => `${t.tag.key}=${t.tag.value}`).join(', '));
  }
}

main()
  .catch(e => console.error(e))
  .finally(() => prisma.$disconnect());