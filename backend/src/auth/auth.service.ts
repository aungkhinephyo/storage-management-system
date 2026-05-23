import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';

/**
 * @class AuthService
 * @description Coordinates identification validation and secure credential verification processes.
 */
@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
  ) {}

  /**
   * @method validateUser
   * @description Assesses whether provided plain text password credentials match stored hashes.
   * @param {string} username Target context identifier.
   * @param {string} pass Plain text challenge password.
   * @returns {Promise<any>} Explicit safe user data stripped of private properties if correct.
   */
  async validateUser(username: string, pass: string): Promise<any> {
    const user = await this.usersService.findByUsername(username);
    if (user && (await bcrypt.compare(pass, user.password))) {
      const { password, ...result } = user;
      return result;
    }
    return null;
  }

  /**
   * @method login
   * @description Finalizes successful authentication transactions by wrapping credential details into signed JWT strings.
   * @param {any} user Explicit user instance to tokenize.
   * @returns {Promise<{ access_token: string }>} Signed access token object payload wrapper.
   */
  async login(user: any) {
    const payload = { username: user.username, sub: user.user_id };
    return {
      access_token: this.jwtService.sign(payload),
    };
  }
}
