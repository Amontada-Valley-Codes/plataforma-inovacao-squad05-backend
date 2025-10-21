import { Controller, Post, Body } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
import { LoginResponseDto } from './dto/login-response.dto';

@ApiTags('Auth')
@Controller('auth')
export class AuthController {
    constructor(private authService: AuthService) { }

    @Post('login')
    @ApiOperation({ summary: 'Realiza login e retorna o token JWT + dados do usuário' })
    @ApiResponse({
        status: 200,
        description: 'Login bem-sucedido',
        type: LoginResponseDto,
    })
    async login(@Body() dto: LoginDto) {
        return this.authService.login(dto);
    }
}
