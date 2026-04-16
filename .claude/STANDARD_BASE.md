# Development Standard — Base

Principios, convenciones y reglas transversales a cualquier proyecto. Este archivo se combina con `STANDARD_BACKEND.md` y/o `STANDARD_FRONTEND.md` segun el tipo de proyecto.

```
Proyecto solo backend  →  STANDARD_BASE.md + STANDARD_BACKEND.md
Proyecto solo frontend →  STANDARD_BASE.md + STANDARD_FRONTEND.md
Proyecto fullstack     →  STANDARD_BASE.md + STANDARD_BACKEND.md + STANDARD_FRONTEND.md
```

> **Comunicacion:** Siempre en español. Codigo (variables, clases, funciones, archivos) siempre en ingles.

---

## 1. Filosofia de Desarrollo

### Principios Core (ordenados por prioridad)

**1. Validacion en frontera, confianza interna**
Los datos se validan SOLO en el punto de entrada (DTOs con class-validator en backend, Zod schemas en frontend). Una vez validados, los servicios internos trabajan con datos limpios sin re-validar. Esto elimina validaciones redundantes y mantiene los servicios enfocados en logica de negocio.

**2. Explicito sobre implicito**
- Relaciones de ORM se cargan explicitamente (`relations: ['category', 'account']`), nunca eager loading global.
- Ownership checks son llamadas explicitas en cada metodo de servicio, no decoradores magicos.
- Endpoints publicos se declaran en whitelist explicita; todo lo demas requiere autenticacion.

**3. Abstraccion solo cuando se justifica**
No crear helpers, mappers, o utilidades para operaciones de un solo uso. Si una transformacion solo la necesita un modulo, va inline en ese modulo. Ejemplo: solo crear un `Mapper` si existen multiples formatos de respuesta para la misma entidad (como single vs list response).

**4. Type safety end-to-end**
TypeScript strict en todo el stack. Generics en servicios HTTP (`get<T>`, `post<T,D>`). Enums compartidos entre capas. Nunca `any` en logica core — solo permitido en integraciones de terceros donde el tipo no esta disponible.

**5. Seguridad como arquitectura, no como feature**
- Multi-tenancy implicito: todo metodo publico de servicio recibe `userId` como parametro obligatorio.
- Ownership check antes de cualquier operacion de lectura/escritura/eliminacion.
- Tokens hasheados en base de datos, nunca en texto plano.
- Validacion en ambos extremos: backend y frontend validan independientemente.

**6. Feature isolation**
Cada feature es un modulo autocontenido con su propia vertical completa. Los modulos se comunican mediante imports explicitos, nunca mediante estado global compartido ni eventos implicitos.

### Anti-patrones (lo que NO hacer)

- NO crear abstracciones para operaciones que solo se usan una vez.
- NO agregar capas o archivos vacios solo por "completar" una arquitectura teorica.
- NO duplicar validacion — se valida una vez en frontera y se confia internamente.
- NO usar `any` en logica de negocio — solo en bordes de integracion con terceros.

---

## 2. Convenciones de Codigo

### Naming

| Elemento | Convencion | Ejemplo |
|----------|-----------|---------|
| Archivos | kebab-case con sufijo de tipo | `create-account.dto.ts`, `auth.service.ts` |
| Clases | PascalCase | `AccountsService`, `CreateAccountRequest` |
| Metodos/variables | camelCase | `findAll`, `totalBalance` |
| Constantes | UPPER_SNAKE_CASE | `PREVIEW_LIMIT`, `API_TIMEOUT` |
| Enum keys | UPPER_SNAKE_CASE | `EMAIL_NOT_VERIFIED`, `FORBIDDEN_RESOURCE` |
| Enum name | PascalCase con sufijo Enum | `ErrorCodeEnum`, `ResponseTypeEnum` |
| Interfaces de DTO | PascalCase descriptivo | `CreateAccountRequest`, `TransactionListResponse` |

### Imports y Exports

- **Path aliases**: `@/` apunta a la raiz del proyecto.
- **Barrel exports**: `index.ts` en cada carpeta publica de componentes, hooks, y features.
- **Imports absolutos** siempre — nunca rutas relativas con `../../`.
- **Orden de imports** (consistente, sin enforce automatico):
  1. Framework / runtime
  2. Librerias externas
  3. Modulos internos propios
  4. Tipos / interfaces

### Commits

```
type(scope): Mensaje en español con verbo en presente
```

- **Types**: `feat`, `refactor`, `fix`, `docs`, `update`
- **Scopes**: nombre del proyecto o capa (`mobile`, `backend`, `shared`, etc.)
- **Mensaje**: Imperativo, en español. Describe QUE hace, no como.
- Ejemplos:
  - `feat(backend): Agrega endpoint verify-reset-code`
  - `refactor(mobile): Crea molecula ScreenHeader y unifica headers`
  - `fix(backend): Aumenta rate limit de ThrottlerModule a 20 req/min`

---

## 3. Seguridad — Checklist por Feature

Al implementar cualquier feature nueva, verificar:

- [ ] Todo endpoint protegido tiene guard de autenticacion.
- [ ] Todo metodo de servicio filtra por `userId` en queries.
- [ ] Operaciones de update/delete verifican ownership antes de ejecutar.
- [ ] DTOs de entrada usan validacion (class-validator o Zod segun la capa).
- [ ] Datos sensibles (password, refreshToken) se excluyen de las respuestas.
- [ ] Endpoints sensibles (login, register, reset-password) tienen rate limiting.
- [ ] Tokens se hashean antes de almacenarse en base de datos.
- [ ] El frontend declara endpoints publicos en whitelist; todo lo demas envia JWT.

---

## 4. Contrato Fullstack — Puente entre Capas

Cuando backend y frontend coexisten, el contrato tipado es el puente:

```
Backend                          Frontend
────────                         ────────
Entity (ORM)                     DTO interface (TypeScript)
  ↓                                ↑
ResponseAPI<T>  ──── HTTP ────→  ResponseAPI<T>
  ↑                                ↓
ErrorCodeEnum   ──── JSON ────→  ErrorCodeEnum (mirror)
  ↑                                ↓
class-validator ──── schema ───→  Zod schema
(valida request)                 (valida formulario)
```

- Los DTOs de frontend son interfaces TypeScript que reflejan los DTOs del backend.
- Los `ErrorCodeEnum` se replican en frontend para manejar errores especificos (ej: `EMAIL_NOT_VERIFIED` redirige a verificacion).
- La validacion es independiente en cada extremo: backend valida lo que recibe, frontend valida lo que el usuario ingresa. Ambos rechazan datos invalidos por su cuenta.

### Contrato de Respuesta Estandarizado

```typescript
interface ResponseAPI<T = {}> {
  responseType: ResponseTypeEnum;  // Success | Warning | Error | Neutral
  title?: string;
  message: string;
  errorCode?: string;              // Codigo tipado del enum ErrorCodeEnum
  data?: T;
}
```

- `errorCode` permite al frontend reaccionar a errores especificos sin parsear strings.
- El filtro global de excepciones del backend garantiza que TODOS los errores salen en este formato.
- En proyectos fullstack, considerar un paquete `shared/` para tipos, enums e interfaces comunes.

---

## 5. Adaptacion por Tipo de Proyecto

| Tipo | Archivos a usar | Notas |
|------|----------------|-------|
| Solo Backend (API) | BASE + BACKEND | Agregar Swagger/OpenAPI. Considerar versionado de API. |
| Solo Frontend (SPA/Mobile) | BASE + FRONTEND | La capa de servicios HTTP se mantiene. |
| Monorepo Fullstack | BASE + BACKEND + FRONTEND | Considerar paquete `shared/` para tipos comunes. |
| Otro framework | BASE + adaptar | Los principios aplican igual. La estructura de carpetas se adapta al framework. |
