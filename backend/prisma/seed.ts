import 'dotenv/config';
import { PrismaPg } from '@prisma/adapter-pg';
import { hash } from 'bcrypt';
import { PrismaClient } from '../src/generated/prisma/client';
import { UserRole } from '../src/generated/prisma/enums';

function seedPassword(key: string): string {
  const value = process.env[key];
  if (!value || value.length < 12 || Buffer.byteLength(value, 'utf8') > 72) {
    throw new Error(
      `${key} must have at least 12 characters and at most 72 UTF-8 bytes`,
    );
  }
  return value;
}

async function seed(): Promise<void> {
  const connectionString = process.env.DIRECT_URL;
  if (!connectionString) throw new Error('DIRECT_URL is required for seeding');

  const adminPassword = seedPassword('SEED_ADMIN_PASSWORD');
  const repPassword = seedPassword('SEED_REP_PASSWORD');
  if (adminPassword === repPassword)
    throw new Error(
      'Use different passwords for the admin and demo representatives',
    );
  const [adminHash, firstRepHash, secondRepHash] = await Promise.all([
    hash(adminPassword, 12),
    hash(repPassword, 12),
    hash(repPassword, 12),
  ]);
  const prisma = new PrismaClient({
    adapter: new PrismaPg({
      connectionString,
      connectionTimeoutMillis: 15_000,
    }),
  });

  try {
    await prisma.$transaction(async (db) => {
      const accounts = [
        {
          email: 'admin@example.test',
          name: 'Demo Admin',
          role: UserRole.ADMIN,
          passwordHash: adminHash,
        },
        {
          email: 'alex.rep@example.test',
          name: 'Alex Rivera',
          role: UserRole.SALES_REP,
          passwordHash: firstRepHash,
        },
        {
          email: 'morgan.rep@example.test',
          name: 'Morgan Lee',
          role: UserRole.SALES_REP,
          passwordHash: secondRepHash,
        },
      ];
      const users = [];
      for (const account of accounts) {
        const user = await db.user.upsert({
          where: { email: account.email },
          create: account,
          update: {},
        });
        if (user.role !== account.role)
          throw new Error('An existing demo account has a different role');
        users.push(user);
      }
      const [, firstRep, secondRep] = users;
      const demoRecords = [
        {
          idSuffix: '1',
          owner: firstRep,
          company: 'Juniper Demo Studio',
          contact: 'Jamie Cole',
          email: 'jamie@example.test',
          value: '2400.00',
        },
        {
          idSuffix: '2',
          owner: secondRep,
          company: 'Maple Demo Supply',
          contact: 'Taylor Finch',
          email: 'taylor@example.test',
          value: '5800.00',
        },
      ];
      const expectedCloseDate = new Date(Date.now() + 30 * 86_400_000);
      const dueDate = new Date(Date.now() + 2 * 86_400_000);

      for (const demo of demoRecords) {
        // Keep fixture identifiers stable so repeated seeds preserve existing edits.
        const companyId = `a0000000-0000-4000-8000-00000000000${demo.idSuffix}`;
        const contactId = `b0000000-0000-4000-8000-00000000000${demo.idSuffix}`;
        const leadId = `c0000000-0000-4000-8000-00000000000${demo.idSuffix}`;
        const dealId = `d0000000-0000-4000-8000-00000000000${demo.idSuffix}`;
        const taskId = `e0000000-0000-4000-8000-00000000000${demo.idSuffix}`;
        const ownerId = demo.owner.id;
        await db.company.upsert({
          where: { id: companyId },
          create: {
            id: companyId,
            name: demo.company,
            website: 'https://example.test',
          },
          update: {},
        });
        await db.contact.upsert({
          where: { id: contactId },
          create: {
            id: contactId,
            name: demo.contact,
            email: demo.email,
            companyId,
          },
          update: {},
        });
        await db.lead.upsert({
          where: { id: leadId },
          create: {
            id: leadId,
            name: demo.contact,
            email: demo.email,
            source: 'REFERRAL',
            status: 'CONTACTED',
            ownerId,
            companyId,
            contactId,
            notes: 'Asked for a product overview.',
          },
          update: {},
        });
        await db.deal.upsert({
          where: { id: dealId },
          create: {
            id: dealId,
            title: `${demo.company} starter proposal`,
            estimatedValue: demo.value,
            expectedCloseDate,
            leadId,
            ownerId,
            companyId,
            contactId,
          },
          update: {},
        });
        await db.task.upsert({
          where: { id: taskId },
          create: {
            id: taskId,
            title: 'Send product overview',
            dueDate,
            leadId,
            assigneeId: ownerId,
          },
          update: {},
        });
      }
    });
  } finally {
    await prisma.$disconnect();
  }
}

void seed().catch((error: unknown) => {
  // Prisma errors can include connection information. Only print safe input errors.
  const message =
    error instanceof Error &&
    /^(DIRECT_URL is required|SEED_|Use different passwords|An existing demo account)/.test(
      error.message,
    )
      ? error.message
      : 'Demo seed failed. Check the direct database connection and apply migrations first.';
  console.error(message);
  process.exitCode = 1;
});
