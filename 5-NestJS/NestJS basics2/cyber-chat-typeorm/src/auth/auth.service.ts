import { Injectable, UnauthorizedException } from '@nestjs/common';
import * as argon2 from 'argon2';
import type { User } from '../users/user.entity.js';
import { UsersService } from '../users/users.service.js';
import { RegisterDto } from './dto/register.dto.js';
import { JwtService } from '@nestjs/jwt';
import { LoginDto } from './dto/login.dto.js';
import type { JwtPayload } from './auth.types.js';

@Injectable()
export class AuthService {
    constructor(
        private readonly jwtService: JwtService,
        private readonly usersService: UsersService) { }
    //TODO: check error handlings
    async register(dto: RegisterDto): Promise<User> {
        const passwordHash = await argon2.hash(dto.password);
        return this.usersService.create(dto.username, passwordHash);
    }

    async login(dto: LoginDto): Promise<string> {
        const user = await this.usersService.findByUsername(dto.username)
        if (!user || !(await argon2.verify(user.passwordHash, dto.password))) {
            throw new UnauthorizedException('Invalid username or password')
        }
        const payload: JwtPayload = { sub: user.id, username: user.username }
        return this.jwtService.signAsync(payload)
    }
}