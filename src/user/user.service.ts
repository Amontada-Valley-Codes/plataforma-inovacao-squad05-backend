import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import * as bcrypt from 'bcrypt';
import { CreateUserDto } from './dto/create-user.dto';

@Injectable()
export class UsersService {
    constructor(private prisma: PrismaService) { }

    async create(dto: CreateUserDto) {
        const hashed = await bcrypt.hash(dto.password, 10);
        return this.prisma.user.create({ data: { ...dto, password: hashed } });
    }

    async findAllByCompany(companyId: string) {
        return this.prisma.user.findMany({ where: { companyId } });
    }
}
