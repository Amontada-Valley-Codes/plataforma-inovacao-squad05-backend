// prisma/seed.ts
import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
    console.log('🌱 Iniciando seed...');

    // 1️⃣ Cria a empresa inicial
    const company = await prisma.company.create({
        data: {
            name: 'Acme Corp',
        },
    });
    console.log(`✅ Empresa criada: ${company.name} (ID: ${company.id})`);

    // 2️⃣ Cria HUB_ADMIN vinculado a essa empresa
    const hashedPassword = await bcrypt.hash('admin123', 10);
    const hubAdmin = await prisma.user.create({
        data: {
            name: "Adm",
            email: 'hubadmin@acme.com',
            password: hashedPassword,
            role: 'HUB_ADMIN',
            companyId: company.id,
        },
    });
    console.log(`✅ HUB_ADMIN criado: ${hubAdmin.email}`);
    console.log('🌟 Seed finalizado com sucesso!');
}

main()
    .catch((e) => {
        console.error('❌ Erro no seed:', e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
