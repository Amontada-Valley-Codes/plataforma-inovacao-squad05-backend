import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import * as bcrypt from 'bcrypt';
import * as jwt from 'jsonwebtoken';
import { LoginDto } from './dto/login.dto';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
    constructor(private prisma: PrismaService, private jwt: JwtService) { }

    async validateUser(email: string, password: string) {
        const user = await this.prisma.user.findUnique({ where: { email } })
        if (!user) throw new UnauthorizedException('Credenciais Inválidas!')

        if (!user.password) throw new UnauthorizedException(
            'Usuário não possui senha definida (Logar com o Google)'
        )

        const isMatch = await bcrypt.compare(password, user.password)
        if (!isMatch) throw new UnauthorizedException('Credenciais Inválidas!')

        return user;
    }

    async login(credentials: LoginDto) {
        const user = await this.validateUser(credentials.email, credentials.password);

        const company = await this.prisma.company.findUnique({
            where: { id: user.companyId },
            select: { name: true },
        });

        const payload = {
            userId: user.id,
            name: user.name,
            email: user.email,
            role: user.role,
            companyId: user.companyId,
            companyName: company?.name || null, // 👈 aqui vem o nome da empresa
        };

        return {
            access_token: this.jwt.sign(payload),
        };
    }

}