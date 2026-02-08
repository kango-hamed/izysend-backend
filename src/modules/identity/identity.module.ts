import { Module } from '@nestjs/common';
import { UsersModule } from './users/users.module';

/**
 * Module Identity - Gestion de l'authentification et des utilisateurs
 * 
 * Regroupe :
 * - Users : Gestion des utilisateurs
 * - Auth : Authentification (à implémenter)
 */
@Module({
  imports: [UsersModule],
  exports: [UsersModule],
})
export class IdentityModule {}
