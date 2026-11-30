import { Body, Controller, Get, HttpCode, HttpStatus, Post } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { RegisterDto } from './dto/register.dto.js';
import { UserResponseDto } from '../users/dto/user-response.dto.js';
import { plainToInstance } from 'class-transformer';
import { LoginDto } from './dto/login.dto.js';
import { Public } from './public.decorator.js';
import { CurrentUser } from './current-user.decorator.js';
import type { AuthUser } from './auth.types.js';

@Controller('auth')
export class AuthController {
    constructor(private readonly authService: AuthService) { }

    @Public()
    @Post('register')
    async register(@Body() dto: RegisterDto): Promise<UserResponseDto> {
        const user = await this.authService.register(dto)
        return plainToInstance(UserResponseDto, user, {
            excludeExtraneousValues: true
        })
    }

    @Public()
    @Post('login')
    @HttpCode(HttpStatus.OK)
    async login(@Body() dto: LoginDto): Promise<{ accessToken: string }> {
        const accessToken = await this.authService.login(dto)
        return { accessToken }
    }

    @Get('me')
    me(@CurrentUser() user:AuthUser):AuthUser{
        return user
    }
}
