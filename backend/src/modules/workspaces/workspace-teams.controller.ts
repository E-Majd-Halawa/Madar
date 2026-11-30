import { Body, Controller, Get, Param, Post, Query } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import type { AuthenticatedUser } from '../auth/strategies/jwt.strategy.js';
import { CurrentUser } from '../auth/decorators/current-user.decorator.js';
import {
  AddMemberDto,
  CandidateUsersQueryDto,
  CreateWorkspaceDto,
} from './dto/workspaces.dto.js';
import { WorkspaceTeamsService } from './workspace-teams.service.js';

/** Team creation and add-by-username; listing/updating members lives in MembersModule. */
@ApiTags('workspaces')
@ApiBearerAuth()
@Controller('workspaces')
export class WorkspaceTeamsController {
  constructor(private readonly teams: WorkspaceTeamsService) {}

  @Post()
  @ApiOperation({ summary: 'Create a workspace or team' })
  create(
    @Body() dto: CreateWorkspaceDto,
    @CurrentUser() user: AuthenticatedUser,
  ) {
    return this.teams.create(dto as any, user);
  }

  @Get(':id/candidate-users')
  @ApiOperation({
    summary: 'Search users who can be added to a workspace (owner/admin only)',
  })
  searchCandidateUsers(
    @Param('id') id: string,
    @Query() query: CandidateUsersQueryDto,
    @CurrentUser() user: AuthenticatedUser,
  ) {
    return this.teams.searchCandidateUsers(id, query, user);
  }

  @Post(':id/members')
  @ApiOperation({ summary: 'Add a member to a workspace by username' })
  addMember(
    @Param('id') id: string,
    @Body() dto: AddMemberDto,
    @CurrentUser() user: AuthenticatedUser,
  ) {
    return this.teams.addMember(id, dto as any, user);
  }
}
