
import { prisma } from '../db';
import { hashPassword } from '../utils/passwords';
async function main() {
  const email = 'demo@tasktrackr.app';
  const passwordHash = await hashPassword('Password123!');
  const user = await prisma.user.upsert({ where: { email }, create: { email, passwordHash }, update: {} });
  await prisma.task.createMany({ data: [ { title: 'Welcome to TaskTrackr', description: 'You can create, update and delete tasks.', userId: user.id }, { title: 'Add due dates', description: 'And filter by status.', status: 'IN_PROGRESS', userId: user.id } ], skipDuplicates: true });
  console.log('Seed complete');
}
main().catch((e)=>{ console.error(e); process.exit(1); }).finally(async ()=>{ await prisma.$disconnect(); });
