import { Injectable, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity';
import * as bcrypt from 'bcrypt';

/**
 * @class UsersService
 * @description Service containing business and database persistence logic regarding application Users.
 */
@Injectable()
export class UsersService {
  /**
   * @constructor
   * @param {Repository<User>} userRepository TypeORM injected repository instance.
   */
  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>,
  ) {}

  /**
   * @method findByUsername
   * @description Retrieves a single user profile from the database based on username string.
   * @param {string} username Unique username indicator.
   * @returns {Promise<User | null>} User record if located.
   */
  async findByUsername(username: string): Promise<User | null> {
    return this.userRepository.findOne({ where: { username } });
  }

  /**
   * @method create
   * @description Standardizes and registers a new User profile with a safely hashed password.
   * @param {Partial<User>} userData Configuration properties for new target user.
   * @returns {Promise<User>} Database record representation of newly registered user.
   * @throws {ConflictException} If the chosen username is already registered.
   */
  async create(userData: Partial<User>): Promise<User> {
    const existing = await this.findByUsername(userData.username);
    if (existing) {
      throw new ConflictException('Username already exists');
    }

    const newUser = this.userRepository.create(userData);

    // Hash password with 10 salt rounds before saving
    newUser.password = await bcrypt.hash(userData.password, 10);

    return this.userRepository.save(newUser);
  }
}
