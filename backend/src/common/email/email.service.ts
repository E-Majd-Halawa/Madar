import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

export interface InvitationEmailInput {
  to: string;
  workspaceName: string;
  inviterName: string;
  role: string;
  acceptUrl: string;
  lang: string;
}

/**
 * Email boundary. Phase 3 ships the log driver only; an SMTP driver can be
 * added later by implementing this class and switching EMAIL_DRIVER.
 */
export abstract class EmailService {
  abstract sendInvitation(input: InvitationEmailInput): Promise<void>;
}

/**
 * Development/test driver. It never sends email; it prints one INFO line.
 *
 * Extension point: create `SmtpEmailService implements EmailService` and bind
 * it when `EMAIL_DRIVER=smtp`. Do not add SMTP credentials until then.
 */
@Injectable()
export class LogEmailService implements EmailService {
  private readonly logger = new Logger(LogEmailService.name);
  private readonly isProduction: boolean;

  constructor(config: ConfigService) {
    this.isProduction = config.get<string>('NODE_ENV') === 'production';
    const driver = config.get<string>('EMAIL_DRIVER') ?? 'log';

    if (this.isProduction && driver === 'log') {
      this.logger.warn(
        'EMAIL_DRIVER=log in production: invitation emails are NOT delivered.',
      );
    }
  }

  async sendInvitation(input: InvitationEmailInput): Promise<void> {
    if (this.isProduction) {
      // No delivery driver yet: do not fail the request and do not log the accept link.
      this.logger.warn(
        `Invitation email not delivered (no email driver): workspace="${input.workspaceName}" role=${input.role}`,
      );
      return;
    }

    this.logger.log(
      `Invitation email to=${input.to} workspace="${input.workspaceName}" inviter="${input.inviterName}" role=${input.role} acceptUrl=${input.acceptUrl}`,
    );
  }
}
