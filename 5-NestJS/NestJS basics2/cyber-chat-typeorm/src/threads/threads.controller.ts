import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  Put,
  Query,
} from '@nestjs/common';
import { ThreadsService } from './threads.service.js';
import { CreateThreadDto } from './dto/create-thread.dto.js';
import { CreateCommentDto } from '../comments/dto/create-comment.dto.js';
import { UpdateThreadDto } from './dto/update-thread.dto.js';
import {
  ThreadResponseDto,
  toThreadResponse,
} from './dto/thread-response.dto.js';
import {
  CommentResponseDto,
  toCommentResponse,
} from '../comments/dto/comment-response.dto.js';
import { ParseDatePipe } from '../common/pipes/parse-date.pipe.js';
import { Public } from '../auth/public.decorator.js';
import { CurrentUser } from '../auth/current-user.decorator.js';
import type { AuthUser } from '../auth/auth.types.js';
import { Roles } from '../auth/roles.decorator.js';
import { ModerationNoteDto } from './dto/moderation-note.dto.js';

@Controller('threads')
export class ThreadsController {
  constructor(private readonly threadsService: ThreadsService) { }

  @Public()
  @Get()
  async findAll(
    @Query('author') author?: string,
    @Query('since', ParseDatePipe) since?: Date,
  ): Promise<ThreadResponseDto[]> {
    const threads = await this.threadsService.findAll(author, since);
    return threads.map(toThreadResponse);
  }

  @Public()
  @Get('authors')
  getAuthorStats() {
    return this.threadsService.getAuthorStats();
  }

  @Public()
  @Get(':id')
  async findById(
    @Param('id', ParseUUIDPipe) id: string,
  ): Promise<ThreadResponseDto> {
    const thread = await this.threadsService.findById(id);
    return toThreadResponse(thread);
  }
  @Post()
  async create(
    @Body() payload: CreateThreadDto,
    @CurrentUser() user: AuthUser,
  ): Promise<ThreadResponseDto> {
    const thread = await this.threadsService.create({
      title: payload.title,
      body: payload.body,
      author: user.username,
    });
    return toThreadResponse(thread);
  }

  @Post(':id/comments')
  async addComment(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() payload: CreateCommentDto,
    @CurrentUser() user: AuthUser,
  ): Promise<CommentResponseDto> {
    const comment = await this.threadsService.addComment(id, {
      body: payload.body,
      author: user.username,
    });
    return toCommentResponse(comment);
  }

  @Patch(':id')
  async update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateThreadDto,
    @CurrentUser() user: AuthUser,
  ): Promise<ThreadResponseDto> {
    const thread = await this.threadsService.update(id, dto, user);
    return toThreadResponse(thread);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(
    @Param('id', ParseUUIDPipe) id: string,
    @CurrentUser() user: AuthUser,
  ): Promise<void> {
    return this.threadsService.remove(id, user);
  }

  @Roles(['moderator'])
  @Put(':id/moderation-note')
  @HttpCode(HttpStatus.NO_CONTENT)
  setModerationNote(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: ModerationNoteDto,
  ): Promise<void> {
    return this.threadsService.setModerationNote(id, dto.note)
  }

  @Roles(['moderator'])
  @Get(':id/moderation-note')
  getModerationNote(
    @Param('id', ParseUUIDPipe) id: string
  ): Promise<{ note: string | null }> {
    return this.threadsService.getModerationNote(id)
  }
}
