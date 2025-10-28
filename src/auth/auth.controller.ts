import { Controller, Post, Body } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
import { LoginResponseDto } from './dto/login-response.dto';
import { LoginStartupDto } from './dto/login-startup.dto';
import { LoginStartupResponseDto } from './dto/login-startup-response.dto';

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

    //-----------------------------------------------

    @Post('loginStartup')
    @ApiOperation({ summary: 'Realiza login e retorna o token JWT + dados da startup' })
    @ApiResponse({
        status: 200,
        description: 'Login bem-sucedido',
        type: LoginStartupResponseDto,
    })
    async loginStartup(@Body() dto: LoginStartupDto) {
        return this.authService.loginStartup(dto);
    }
}
