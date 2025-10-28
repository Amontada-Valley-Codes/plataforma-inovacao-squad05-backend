import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import * as bcrypt from 'bcrypt';
import * as jwt from 'jsonwebtoken';
import { LoginDto } from './dto/login.dto';
import { JwtService } from '@nestjs/jwt';
import { LoginStartupDto } from './dto/login-startup.dto';

@Injectable()
export class AuthService {
    constructor(private prisma: PrismaService, private jwt: JwtService) { }

    async validateUser(email: string, password: string) {
        const user = await this.prisma.user.findUnique({ where: { email } })
        if (!user) throw new UnauthorizedException('Credenciais Inválidas!')

        if (!user.password) throw new UnauthorizedException(
            'Usuário não possui senha definida'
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
            companyName: company?.name || null,
        };

        return {
            access_token: this.jwt.sign(payload),
        };
    }

    //------------------------------------------------


    async validateStartup(name: string, cnpj: string) {
        const startup = await this.prisma.startup.findUnique({ where: { cnpj } })
        if (!startup) throw new UnauthorizedException('Credenciais Inválidas!')

        if (!startup.cnpj) throw new UnauthorizedException(
            'Usuário não possui CNPJ definido'
        )

        if (startup.name !== name) throw new UnauthorizedException('Credenciais Inválidas!')
            
        return startup;
    }

    async loginStartup(credentials: LoginStartupDto) {
        const startup = await this.validateStartup(credentials.name, credentials.cnpj);

        const payload = {
            startupId: startup.id,
            name: startup.name,
            cnpj: startup.cnpj
        };

        return {
            access_token: this.jwt.sign(payload),
        };
    }

}