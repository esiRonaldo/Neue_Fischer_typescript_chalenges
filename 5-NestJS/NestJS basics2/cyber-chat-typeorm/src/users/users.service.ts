import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { Repository } from 'typeorm';
import { type Role, User } from './user.entity.js';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly users: Repository<User>,
  ) { }
  async findByUsername(username: string): Promise<User | null> {
    return this.users.findOneBy({ username });
  }

  async create(username: string, passwordHash: string): Promise<User> {
    if (await this.users.existsBy({ username })) {
      throw new ConflictException(`Username ${username} is already taken`);
    }
    return this.users.save(this.users.create({ username, passwordHash }));
  }

  async setRole(username: string, role: Role): Promise<void> {
    const result = await this.users.update({ username }, { role });
    if (!result.affected) {
      throw new NotFoundException(`User ${username} not found`);
    }
  }
}
