import { Module } from '@nestjs/common';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';

/**
 * Module Identity - Gestion de l'authentification et des utilisateurs
 * 
 * Regroupe :
 * - Users : Gestion des utilisateurs
 * - Auth : Authentification (à implémenter)
 */
@Module({
  imports: [UsersModule, AuthModule],
  exports: [UsersModule, AuthModule],
})
export class IdentityModule {}
