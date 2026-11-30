import { ConflictException, Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { User } from './user.entity.js';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class UsersService {
    constructor(
        @InjectRepository(User)
        private readonly users: Repository<User>
    ) { }
    async findByUsername(username: string): Promise<User | null> {
        return this.users.findOneBy({ username })
    }

    async create(username: string, passwordHash: string): Promise<User> {
        if (await this.users.existsBy({ username })) {
            throw new ConflictException(`Username ${username} is already taken`)
        }
        return this.users.save(this.users.create({ username, passwordHash }))
    }
}
