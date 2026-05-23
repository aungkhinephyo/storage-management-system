import {
  Controller,
  Post,
  Body,
  UseGuards,
  Request,
  UnauthorizedException,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { UsersService } from '../users/users.service';
import { AuthGuard } from '@nestjs/passport';

/**
 * @class AuthController
 * @description Exposes high-level authentication management REST routes to clients.
 */
@Controller('auth')
export class AuthController {
  constructor(
    private authService: AuthService,
    private usersService: UsersService,
  ) {}

  /**
   * @method login
   * @description Receives, checks, and validates raw user session requests.
   */
  @Post('login')
  async login(@Body() body: any) {
    const user = await this.authService.validateUser(
      body.username,
      body.password,
    );
    if (!user) {
      throw new UnauthorizedException('Invalid credentials matching records');
    }
    return this.authService.login(user);
  }

  /**
   * @method register
   * @description Handles administrative setup calls for new staff entries.
   * NOTE: This route is placeholder restricted; checks incoming request context for original admin identity.
   */
  @Post('register')
  async register(@Body() body: any) {
    // Basic assignment restriction rule: Only admin can trigger user construction
    // For now, checking against the initial username. In an advanced version, this would check a 'role' column.
    if (!body.adminPassphrase || body.adminPassphrase !== 'admin-root-key') {
      throw new UnauthorizedException(
        'Only an administrator can perform user creation tasks.',
      );
    }
    return this.usersService.create({
      username: body.username,
      email: body.email,
      password: body.password,
    });
  }
}
