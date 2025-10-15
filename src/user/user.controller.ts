import { Controller, Post, Body, Get, Req, UseGuards, Delete, Param } from '@nestjs/common';
import { UsersService } from './user.service';
import { CreateUserDto } from './dto/create-user.dto';
import { AuthGuard } from '@nestjs/passport';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { ApiBearerAuth, ApiTags, ApiOperation } from '@nestjs/swagger';

@ApiTags('Users')
@ApiBearerAuth()
@Controller('users')
@UseGuards(AuthGuard('jwt'), RolesGuard)
export class UsersController {
    constructor(private usersService: UsersService) { }

    @Post()
    @Roles('HUB_ADMIN', 'MANAGER')
    @ApiOperation({ summary: 'Criar novo usuário' })
    async create(@Body() dto: CreateUserDto, @Req() req) {
        return this.usersService.create(dto, req.user);
    }

    @Get()
    @Roles('HUB_ADMIN', 'MANAGER')
    @ApiOperation({ summary: 'Listar usuários da empresa logada' })
    async findAll(@Req() req) {
        return this.usersService.findAllByCompany(req.user);
    }

    @Delete(':id')
    @Roles('MANAGER')
    @ApiOperation({ summary: 'Deletar usuário' })
    async delete(@Param('id') id: string, @Req() req) {
        return this.usersService.deleteUser(id, req.user);
    }
}
