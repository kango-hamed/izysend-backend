import { SetMetadata } from '@nestjs/common';

/**
 * Décorateur pour marquer une route comme idempotente.
 * Les requêtes idempotentes peuvent être répétées sans effets secondaires.
 * 
 * @example
 * ```typescript
 * @Post()
 * @Idempotent()
 * async createOrder(@Body() dto: CreateOrderDto) {
 *   return this.ordersService.create(dto);
 * }
 * ```
 */
export const IDEMPOTENT_KEY = 'idempotent';
export const Idempotent = () => SetMetadata(IDEMPOTENT_KEY, true);
