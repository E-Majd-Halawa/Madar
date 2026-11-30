import { Module } from '@nestjs/common';
import { PrismaModule } from '../../database/prisma.module.js';
import { WorkspaceScopeGuard } from '../../common/guards/workspace-scope.guard.js';
import { WorkspaceTeamsController } from './workspace-teams.controller.js';
import { WorkspaceTeamsService } from './workspace-teams.service.js';
import { WorkspacesController } from './workspaces.controller.js';
import { WorkspacesRepository } from './workspaces.repository.js';
import { WorkspacesService } from './workspaces.service.js';

@Module({
  imports: [PrismaModule],
  controllers: [WorkspacesController, WorkspaceTeamsController],
  providers: [WorkspacesService, WorkspaceTeamsService, WorkspacesRepository, WorkspaceScopeGuard],
  exports: [WorkspacesService, WorkspacesRepository],
})
export class WorkspacesModule {}
