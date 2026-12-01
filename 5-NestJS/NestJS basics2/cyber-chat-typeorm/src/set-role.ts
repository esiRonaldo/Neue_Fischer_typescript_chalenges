import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { UsersService } from './users/users.service.js';

const [username, role] = process.argv.slice(2);

if (!username || (role !== 'member' && role !== 'moderator')) {
  console.error('Usage: node dist/set-role.js <username> <member|moderator>');
  process.exit(1);
}

const app = await NestFactory.createApplicationContext(AppModule, {
  logger: ['error'],
});

try {
  await app.get(UsersService).setRole(username, role);
  console.log(`${username} is now ${role}`);
} catch (error) {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
} finally {
  await app.close();
}

// npm run build
// node dist/set-role.js                  # → Usage: ...
// node dist/set-role.js ada moderator    # → ada is now moderator
// node dist/set-role.js ghost moderator  # → User ghost not found