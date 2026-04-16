# Development Standard — Backend API

Arquitectura, patrones y reglas para proyectos backend. Complementa `STANDARD_BASE.md`.

---

## 1. Arquitectura — Layered + Feature Modules

```
project/
├── src/
│   ├── config/                  # Configuracion de ORM, mail, third-party
│   ├── database/
│   │   ├── entities/            # Entidades ORM (una por archivo)
│   │   └── repositories/       # Wrappers ligeros de Repository<T>
│   ├── modules/                 # Feature modules autocontenidos
│   │   └── [feature]/
│   │       ├── feature.module.ts
│   │       ├── feature.controller.ts    # THIN: solo ruteo y decoradores
│   │       ├── feature.service.ts       # THICK: toda la logica de negocio
│   │       ├── dto/                     # Request DTOs (class-validator)
│   │       ├── models/                  # Response models (clases tipadas)
│   │       ├── mappers/                 # Solo si hay multiples formatos de respuesta
│   │       └── services/                # Sub-servicios si la feature es compleja
│   └── common/                  # Cross-cutting concerns
│       ├── decorators/          # Custom decorators (ej: @User)
│       ├── enum/                # Enums compartidos (ErrorCode, ResponseType)
│       ├── filters/             # Global exception filter
│       ├── guards/              # JWT guards
│       ├── interfaces/          # Interfaces compartidas (ResponseAPI)
│       ├── providers/           # Third-party wrappers (mail, etc.)
│       ├── strategies/          # Passport strategies
│       └── utils/               # Funciones puras compartidas
```

### Flujo de datos

```
Request → Controller (validacion DTO) → Service (logica + ownership) → Repository → Entity → DB
                                                                                          ↓
Response ← Controller (return directo) ← Service (ResponseAPI o entidad) ← Repository ← Entity
```

---

## 2. Reglas por Capa

### Controller (THIN)

- Maximo 3-5 lineas por metodo: recibir params, llamar service, retornar.
- Decoradores: `@UseGuards`, `@Throttle`, `@HttpCode` cuando aplique.
- Coercion de tipos: `+id` para convertir string a number de URL params.
- Guard a nivel de clase (`@UseGuards(JwtAccessGuard)`) salvo endpoints publicos.
- Verbos HTTP estandar:

| Operacion | Verbo | Patron |
|-----------|-------|--------|
| Crear | `@Post()` | `create(@User('id') userId, @Body() dto)` |
| Listar | `@Get()` | `findAll(@User('id') userId)` |
| Obtener | `@Get(':id')` | `findOne(@Param('id') id, @User('id') userId)` |
| Actualizar | `@Patch(':id')` | `update(@Param('id') id, @User('id') userId, @Body() dto)` |
| Eliminar | `@Delete(':id')` | `delete(@Param('id') id, @User('id') userId)` |

### Service (THICK)

- Toda la logica de negocio vive aqui.
- Todo metodo publico recibe `userId` como primer parametro.
- **Patron de verificacion**: buscar recurso filtrando por userId → si no existe, `NotFoundException` con `ErrorCode`.
- **Patron de actualizacion**: `Object.assign(entity, updateDto)` para partial updates.
- **Sub-servicios**: solo cuando una feature tiene responsabilidades claramente separables (ej: `EmailVerificationService`, `PasswordResetService` dentro de auth).
- Logger inyectado para trazabilidad de operaciones.

### Repository

- Wrapper minimo que extiende `Repository<T>` del ORM.
- Sin metodos custom — las queries se construyen inline en servicios.
- Se inyecta via constructor y se registra como provider en el modulo.

```typescript
@Injectable()
export class AccountRepository extends Repository<Account> {
  constructor(private dataSource: DataSource) {
    super(Account, dataSource.createEntityManager());
  }
}
```

### Module

- Cada feature module registra su entity, repository, service, y controller.
- Exporta service y repository si otros modulos los necesitan.
- Un `modules.module.ts` central importa todos los feature modules.

```typescript
@Module({
  imports: [TypeOrmModule.forFeature([Account])],
  controllers: [AccountsController],
  providers: [AccountsService, AccountRepository],
  exports: [AccountsService, AccountRepository],
})
export class AccountsModule {}
```

---

## 3. Entidades ORM

### Convenciones

- Tabla: **snake_case** (`email_verification_tokens`).
- Columnas: **snake_case** con `name:` explicito cuando difiere del campo (`@JoinColumn({ name: 'user_id' })`).
- Propiedades en clase: **camelCase** (`createdAt`, `isVerified`).
- Timestamps: `@CreateDateColumn({ name: 'created_at' })`.

### Relaciones

```typescript
// Hard delete (CASCADE) — eliminar padre elimina hijos
@ManyToOne(() => User, (user) => user.accounts, { onDelete: 'CASCADE' })
@JoinColumn({ name: 'user_id' })
user: User;

// Soft delete (SET NULL) — eliminar padre nullifica referencia
@ManyToOne(() => Category, (category) => category.transactions, { onDelete: 'SET NULL' })
category: Category | null;

// Nullable relation — null indica entidad global (ej: categorias compartidas)
@ManyToOne(() => User, { nullable: true, onDelete: 'CASCADE' })
user: User | null;  // null = recurso global
```

### Enums en entidad

```typescript
@Column({ type: 'enum', enum: CategoryTypeEnum })
type: CategoryTypeEnum;  // Enum nativo de base de datos
```

---

## 4. DTOs y Validacion

### Request DTOs (class-validator)

```typescript
export class CreateAccountRequest {
  @ApiProperty({ description: 'Nombre de la cuenta', example: 'Cuenta Corriente' })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({ description: 'Balance inicial', example: 1000, required: false })
  @IsNumber()
  @IsOptional()
  balance?: number;
}
```

### Reglas de DTOs

- **Naming**: `CreateXRequest`, `UpdateXRequest`, `FilterXQuery`.
- **Cada DTO es standalone** — no herencia entre DTOs.
- **`@ApiProperty` siempre** — Swagger documentado desde el DTO.
- **`@IsOptional()` + `?`** siempre juntos en campos opcionales.
- **Query params**: usar `@Type(() => Number)` para coercion de tipos desde URL.

### Response Models

- Clases tipadas en `models/`, no interfaces.
- Naming: `TransactionResponse`, `TransactionListResponse`.
- CRUD simple puede retornar la entidad directamente (sin modelo separado).
- Crear modelo solo cuando la respuesta difiere de la entidad (campos calculados, relaciones aplanadas, formatos distintos para list vs detail).

---

## 5. Patron de Errores

### Excepciones tipadas con ErrorCode

```typescript
// Siempre usar excepciones de NestJS con errorCode tipado
throw new NotFoundException({
  message: 'Account not found',
  errorCode: ErrorCodeEnum.ACCOUNT_NOT_FOUND,
});

throw new ForbiddenException({
  message: 'You can only update your own accounts',
  errorCode: ErrorCodeEnum.FORBIDDEN_RESOURCE,
});
```

### ErrorCodeEnum

- Un enum centralizado con todos los codigos de error del sistema.
- Naming: `DOMAIN_DESCRIPTION` (ej: `ACCOUNT_NOT_FOUND`, `EMAIL_NOT_VERIFIED`).
- Se replica en frontend para manejar errores especificos.

### AllExceptionsFilter

- Filtro global `@Catch()` que convierte toda excepcion a formato `ResponseAPI`.
- Extrae `message`, `title`, `errorCode` de excepciones HTTP.
- Log automatico de todos los errores con Logger.
- Errores no controlados devuelven mensaje generico sin exponer detalles internos.

---

## 6. Autenticacion y Seguridad

### JWT Dual (Access + Refresh)

- Access token: corto (15m), se envia en header `Authorization: Bearer`.
- Refresh token: largo (7d), se envia en body, hasheado con bcrypt en DB.
- Estrategias Passport separadas: `jwt-access` (header) y `jwt-refresh` (body).
- Guards tipados: `JwtAccessGuard`, `JwtRefreshGuard`.

### Custom User Decorator

```typescript
// Extrae datos del payload JWT
@User('id') userId: number       // Campo especifico
@User() user: TokenPayload       // Payload completo
```

### Token Provider centralizado

- Clase `JwtProvider` genera y verifica tokens.
- Un solo punto de generacion para access y refresh.
- Payload minimo: `{ id, email }`.

### Password y Token Hashing

- Passwords: `bcrypt.hash(password, 10)`.
- Refresh tokens: `bcrypt.hash(token, 10)` antes de guardar en DB.
- Verification codes: `SHA256` hash para tokens de un solo uso.
- Comparacion: `bcrypt.compare()` — nunca comparar strings directamente.

---

## 7. Mappers

- Crear mapper solo cuando una entidad necesita **multiples formatos de respuesta**.
- El mapper es una clase `@Injectable()` con metodos `toResponse()` y `toListResponse()`.
- Responsabilidades del mapper: coercion de tipos (`Number(decimal)`), optional chaining, formateo de fechas, aplanamiento de relaciones.
- Si la entidad se retorna tal cual, NO crear mapper.

---

## 8. Checklist de Nueva Feature

1. **Entity**: Crear/modificar entidad con relaciones y decoradores ORM.
2. **Repository**: Crear wrapper de `Repository<T>` si es entidad nueva.
3. **DTOs**: Crear `CreateXRequest`, `UpdateXRequest` con class-validator + `@ApiProperty`. Response models si aplica.
4. **Service**: Implementar CRUD con ownership checks. `userId` en todo metodo publico.
5. **Controller**: Thin — ruteo, guards, delegacion al service.
6. **Module**: Registrar entity, repository, service, controller. Exportar lo necesario.
7. **Error codes**: Agregar codigos nuevos a `ErrorCodeEnum`.
8. **Throttling**: Rate limiting especifico en endpoints sensibles.

### Anti-patrones Backend

- NO crear interceptors para transformar respuestas — el servicio decide su formato.
- NO crear decoradores custom para permisos — ownership se verifica en el servicio.
- NO usar global pipes para validacion de query params — cada DTO se aplica explicitamente.
- NO crear custom repository methods (`findByName`) — queries inline en servicios.
