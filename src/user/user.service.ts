import { Injectable, BadRequestException, ForbiddenException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import * as bcrypt from 'bcrypt';
import { CreateUserDto } from './dto/create-user.dto';

@Injectable()
export class UsersService {
    constructor(private prisma: PrismaService) { }

    /**
     * Cria um usuário
     * HUB_ADMIN precisa informar companyId
     * Outros usuários automaticamente usam companyId do usuário logado
     */
    async create(dto: CreateUserDto, currentUser: any) {
        const hashed = await bcrypt.hash(dto.password, 10);

        let companyId: string;

        if (currentUser.role === 'HUB_ADMIN') {
            if (!dto.companyId) {
                throw new BadRequestException('HUB_ADMIN deve informar companyId');
            }
            companyId = dto.companyId;
        } else {
            // Para qualquer outro usuário, força companyId = do usuário logado
            companyId = currentUser.companyId;
        }

        return this.prisma.user.create({
            data: {
                name: dto.name,
                email: dto.email,
                password: hashed,
                role: dto.role,
                companyId,
            },
        });
    }

    /**
     * Lista todos os usuários de uma empresa
     */
    async findAllByCompany(currentUser: any) {
        // HUB_ADMIN pode ver todos os usuários de todas as empresas, opcionalmente
        if (currentUser.role === 'HUB_ADMIN') {
            return this.prisma.user.findMany();
        }

        return this.prisma.user.findMany({
            where: { companyId: currentUser.companyId },
        });
    }

    async deleteUser(id: string, currentUser: any) {
        const user = await this.prisma.user.findUnique({ where: { id } });

        if (!user) {
            throw new BadRequestException('Usuário não encontrado');
        }

        // Verifica se o usuário logado é MANAGER
        if (currentUser.role !== 'MANAGER') {
            throw new ForbiddenException('Apenas gestores podem deletar usuários.');
        }

        // Verifica se o usuário pertence à mesma empresa do manager
        if (user.companyId !== currentUser.companyId) {
            throw new ForbiddenException('Você só pode deletar usuários da sua empresa.');
        }

        // Tudo certo, pode deletar
        return this.prisma.user.delete({ where: { id } });
    }
}
