import { Injectable } from '@nestjs/common';
import * as argon2 from 'argon2';
import type { User } from '../users/user.entity.js';
import { UsersService } from '../users/users.service.js';
import { RegisterDto } from './dto/register.dto.js';

@Injectable()
export class AuthService {
    constructor(private readonly usersService: UsersService) { }
//TODO: check error handlings
    async register(dto: RegisterDto): Promise<User> {
        const passwordHash = await argon2.hash(dto.password);
        return this.usersService.create(dto.username, passwordHash);
    }
}