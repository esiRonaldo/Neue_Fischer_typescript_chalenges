import { IsIn } from 'class-validator';
import type { Role } from '../user.entity.js';

export class UpdateRoleDto {
  @IsIn(['member', 'moderator'])
  role: Role;
}