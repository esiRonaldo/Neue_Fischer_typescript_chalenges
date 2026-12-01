import {
  Body,
  Controller,
  HttpCode,
  HttpStatus,
  Param,
  Patch,
} from '@nestjs/common';
import { UsersService } from './users.service.js';
import { Roles } from '../auth/roles.decorator.js';
import { UpdateRoleDto } from './dto/update-role.dto.js';

@Roles(['moderator'])
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Patch(':username/role')
  @HttpCode(HttpStatus.NO_CONTENT)
  updateRole(
    @Param('username') username: string,
    @Body() dto: UpdateRoleDto,
  ): Promise<void> {
    return this.usersService.setRole(username, dto.role);
  }
}