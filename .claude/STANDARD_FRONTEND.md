# Development Standard — Frontend / Mobile

Arquitectura, patrones y reglas para proyectos frontend (React / React Native). Complementa `STANDARD_BASE.md`.

---

## 1. Arquitectura — Clean Architecture Pragmatica

```
project/
├── app/                         # Routing (file-based con Expo Router, o pages/)
│   ├── (auth)/                  # Grupo de rutas de autenticacion
│   ├── (tabs)/                  # Grupo de rutas principales (tabs/sidebar)
│   └── _layout.tsx              # Root layout con providers globales
├── src/
│   ├── core/                    # Logica de negocio (NO depende de UI)
│   │   ├── api/                 # ApiError class, ResponseAPI interface
│   │   ├── config/              # Variables de entorno, configuracion
│   │   ├── constants/           # Endpoints, storage keys, domain constants
│   │   ├── dto/                 # Interfaces TypeScript de request/response
│   │   ├── enums/               # Enums de dominio
│   │   ├── schemas/             # Zod schemas (validacion de formularios)
│   │   ├── services/            # Servicios HTTP (singletons)
│   │   └── store/               # Zustand stores (client state)
│   └── ui/                      # Presentacion (depende de core/)
│       ├── components/          # Design system (Atomic Design)
│       │   ├── atoms/           # Elementos base: Button, Input, Alert, Toast
│       │   ├── molecules/       # Compuestos: FormField, ScreenHeader, SelectField
│       │   └── index.ts         # Barrel export
│       ├── features/            # Componentes por dominio: accounts/, transactions/
│       ├── hooks/               # Custom hooks (TanStack Query wrappers)
│       ├── theme/               # Colores, design tokens
│       └── utils/               # Funciones de UI (icon mapping, formatters)
```

### Regla de dependencia

```
core/ ← NO depende de ui/
ui/   → PUEDE importar de core/
app/  → PUEDE importar de core/ y ui/
```

---

## 2. Componentes UI — Atomic Design Pragmatico

| Nivel | Que contiene | Regla |
|-------|-------------|-------|
| **Atoms** | Elementos UI base reutilizables | Sin logica de negocio. Props tipadas. Variantes via props (variant, size). |
| **Molecules** | Composicion de 2+ atoms | Pueden tener logica de formulario (Controller wrapper). Sin fetch de datos. |
| **Features** | Componentes de dominio especifico | Stateless display containers: reciben datos como props, nunca fetchean. |

### Reglas

- NO forzar organisms ni templates si no se necesitan. El salto natural es: atoms → molecules → features.
- Cada nivel tiene su `index.ts` con barrel exports.
- Los **atoms** son 100% agnósticos al dominio — un `Button` no sabe que existe una "transaccion".
- Las **molecules** combinan atoms y pueden wrappear logica de formulario (`Controller` de RHF).
- Los **features** son **stateless display containers**: reciben toda la data como props, nunca llaman servicios ni hooks de datos. Ejemplos: `TransactionList`, `AccountCard`, `TransactionFilters`.
- La **pantalla (screen)** es quien orquesta: llama hooks, gestiona loading/error/empty states, y pasa datos a features.

### Variantes de componentes

```typescript
const variantStyles: Record<ButtonVariant, string> = {
  primary: "bg-primary-6 active:bg-primary-7",
  secondary: "bg-secondary-first-medium",
  outline: "border-2 border-primary-6 bg-transparent",
  ghost: "bg-transparent active:bg-gray-100",
};
```

---

## 3. State Management Strategy

### Separacion por tipo de estado

| Tipo de Estado | Herramienta | Cuando usarla |
|---------------|-------------|---------------|
| **Server state** (datos de API) | **TanStack Query** | Accounts, transactions, categories, user profile — cualquier dato que viene del backend |
| **Client state** (sesion, UI) | **Zustand** | Auth session, theme, preferencias, filtros globales persistidos |
| **Form state** (inputs) | **React Hook Form + Zod** | Formularios de creacion/edicion. Nunca usar store global para forms |
| **Local UI state** | **useState** | Modals abiertos/cerrados, toggles, estado efimero de un solo componente |

### Cuando NO usar estado global

- Estado que solo un componente necesita → `useState` local.
- Estado de formulario → React Hook Form (ya maneja dirty, errors, submission).
- Datos que vienen de una API → TanStack Query, nunca Zustand.
- Comunicacion padre-hijo directa → props, no store.

---

### 3.1 TanStack Query — Server State

Reemplaza los hooks manuales de `useState` + `useEffect` + `useCallback` + `try/catch/finally`.

**Reglas:**
- Cada entidad tiene una `queryKey` unica: `['accounts']`, `['transactions', filters]`, `['categories']`.
- `staleTime` configurado por tipo de dato: categorias (5min), accounts (30s), transactions (0 — siempre fresh).
- Mutaciones (`useMutation`) invalidan las queries relacionadas via `invalidateQueries`.
- Crear transaccion → invalida `['transactions']` Y `['accounts']` (porque el balance cambia).
- Los hooks custom wrappean `useQuery`/`useMutation` para mantener la API limpia.
- Los servicios HTTP existentes se usan como `queryFn` — TanStack Query no reemplaza la capa de servicios.

**Patron de query keys:**

```typescript
// Keys centralizadas para consistencia
export const queryKeys = {
  accounts: {
    all: ['accounts'] as const,
    detail: (id: number) => ['accounts', id] as const,
  },
  transactions: {
    all: ['transactions'] as const,
    list: (filters: FilterTransactionsParams) => ['transactions', 'list', filters] as const,
  },
  categories: {
    all: ['categories'] as const,
  },
} as const;
```

**Patron del hook de lectura:**

```typescript
export function useAccounts() {
  return useQuery({
    queryKey: queryKeys.accounts.all,
    queryFn: () => AccountService.findAll(),
  });
}
```

**Patron del hook de mutacion:**

```typescript
export function useCreateTransaction() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: TransactionService.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.transactions.all });
      queryClient.invalidateQueries({ queryKey: queryKeys.accounts.all });
    },
  });
}
```

**Mapa de invalidacion — que se invalida al mutar cada entidad:**

| Mutacion | Invalida |
|----------|----------|
| Crear/editar/eliminar transaccion | `['transactions']` + `['accounts']` (balance cambia) |
| Crear/editar/eliminar cuenta | `['accounts']` |
| Crear/editar/eliminar categoria | `['categories']` |

---

### 3.2 Zustand — Client State

**Reglas:**
- Un store por dominio: `useAuthStore`, `usePreferencesStore`.
- Stores usan `persist` middleware cuando el estado debe sobrevivir reinicios (auth, preferencias).
- Selectores granulares: `useAuthStore((s) => s.user)` — nunca suscribirse al store entero.
- Sin logica async compleja en stores — eso va en servicios o mutations.
- NO usar Zustand para datos del servidor — eso es server state y va en TanStack Query.

**Patron del store:**

```typescript
interface AuthState {
  user: UserResponse | null;
  isAuthenticated: boolean;
  setUser: (user: UserResponse) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      setUser: (user) => set({ user, isAuthenticated: true }),
      logout: () => set({ user: null, isAuthenticated: false }),
    }),
    {
      name: 'auth-storage',
      storage: createJSONStorage(() => secureStorage),
    }
  )
);
```

**Naming de stores:**

| Store | Sufijo | Ejemplo |
|-------|--------|---------|
| Hook del store | `use` + dominio + `Store` | `useAuthStore`, `usePreferencesStore` |
| Archivo | dominio + `.store.ts` | `auth.store.ts`, `preferences.store.ts` |
| Ubicacion | `src/core/store/` | — |

---

### 3.3 React Hook Form + Zod — Form State

Ya existente. No cambia con la adopcion de TanStack Query + Zustand.

**Patron:**

```typescript
const { control, handleSubmit, formState: { errors, isSubmitting } } = useForm<FormValues>({
  resolver: zodResolver(schema),
  defaultValues: { ... },
});
```

**Reglas:**
- Un schema Zod por formulario en `src/core/schemas/[feature]/`.
- Tipos inferidos con `z.infer<typeof schema>` y sufijo `FormValues`.
- Molecules como `FormField<T>` wrappean `Controller` de RHF.
- Nunca guardar form state en Zustand ni en TanStack Query.

---

## 4. Servicios HTTP

### Patron base: Clase abstracta con herencia

```
HttpService (abstract)
├── Axios instance + interceptors (JWT, error handling)
├── Metodos protegidos genericos: get<T>, post<T,D>, put<T,D>, patch<T,D>, delete<T>
│
├── AuthService extends HttpService      → export default new AuthService()
├── AccountService extends HttpService   → export default new AccountService()
├── TransactionService extends HttpService
└── CategoryService extends HttpService
```

**Reglas:**
- Cada servicio concreto es un **singleton** exportado como default.
- Los interceptors inyectan JWT automaticamente (excepto endpoints publicos en whitelist).
- Los errores se convierten a `ApiError` tipado con la misma estructura de `ResponseAPI`.
- El interceptor de 401 intenta refresh token antes de rechazar.
- Los servicios son **la unica capa que habla HTTP**. Ni componentes, ni hooks, ni stores hacen requests directos.
- TanStack Query usa los metodos de estos servicios como `queryFn` / `mutationFn`.

---

## 5. DTOs y Schemas

### Separacion de responsabilidades

| Capa | Que define | Donde vive | Ejemplo |
|------|-----------|------------|---------|
| **DTOs** (interfaces) | Contrato de datos con la API | `src/core/dto/` | `Account`, `CreateAccountRequest`, `TransactionListResponse` |
| **Schemas** (Zod) | Validacion de formularios | `src/core/schemas/` | `createTransactionSchema`, `loginSchema` |
| **Form types** (inferidos) | Tipos del formulario | Inferidos del schema | `CreateTransactionFormValues = z.infer<typeof schema>` |

- DTOs definen el **contrato API** — lo que el backend envia y recibe.
- Schemas validan **input del usuario** — lo que el formulario acepta.
- Son complementarios, no redundantes.

### Naming

| Tipo | Convencion | Ejemplo |
|------|-----------|---------|
| Zod schema | camelCase + `Schema` | `createTransactionSchema` |
| Tipo inferido | PascalCase + `FormValues` | `CreateTransactionFormValues` |
| DTO interface | PascalCase descriptivo | `TransactionListResponse` |
| Request DTO | `Create/Update` + entidad + `Request` | `CreateAccountRequest` |

---

## 6. Hooks (Capa de Integracion)

Los hooks en `src/ui/hooks/` son wrappers de TanStack Query que exponen la API limpia a las pantallas.

### Patron de hook de lectura

```typescript
// useAccounts.ts
export function useAccounts() {
  return useQuery({
    queryKey: queryKeys.accounts.all,
    queryFn: () => AccountService.findAll(),
  });
}

// Con filtrado client-side (categorias)
export function useCategories(options?: { type?: CategoryType }) {
  const query = useQuery({
    queryKey: queryKeys.categories.all,
    queryFn: () => CategoryService.findAll(),
    staleTime: 5 * 60 * 1000, // 5 minutos — casi nunca cambian
  });

  const filtered = useMemo(
    () => options?.type
      ? query.data?.filter((c) => c.type === options.type) ?? []
      : query.data ?? [],
    [query.data, options?.type],
  );

  return { ...query, data: filtered };
}
```

### Patron de hook de mutacion

```typescript
// useCreateTransaction.ts
export function useCreateTransaction() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: TransactionService.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.transactions.all });
      queryClient.invalidateQueries({ queryKey: queryKeys.accounts.all });
    },
  });
}
```

### Reglas de hooks

- Un hook por operacion: `useAccounts`, `useCreateAccount`, `useUpdateAccount`, `useDeleteAccount`.
- Los hooks de lectura retornan lo que `useQuery` retorna (`{ data, isLoading, error, refetch }`).
- Los hooks de mutacion retornan lo que `useMutation` retorna (`{ mutate, mutateAsync, isPending }`).
- Barrel export en `src/ui/hooks/index.ts`.

---

## 7. Estilos

- **NativeWind / Tailwind CSS** como unico sistema de estilos.
- Colores definidos en `theme/colors.ts` e integrados en `tailwind.config.js`.
- **NO usar** `StyleSheet.create` ni `styled-components`.
- Variantes de componentes via maps de clases Tailwind (ver seccion 2).
- Inline styles solo cuando Tailwind/NativeWind no lo soporta (ej: `shadowColor` en iOS).

---

## 8. Pantallas (Screens)

Las pantallas son el punto de orquestacion. Patron:

```
Screen
├── Hooks de datos (TanStack Query)
├── Hooks de formulario (RHF + Zod) si aplica
├── Estado local (useState) para UI efimera
├── Handlers (onSubmit, onPress)
└── Render
    ├── Loading state
    ├── Error state
    ├── Empty state
    └── Content (componentes feature + atoms/molecules)
```

**Reglas:**
- La pantalla llama hooks y pasa datos como props a features.
- La pantalla maneja los 3 estados: loading, error, empty.
- Mutaciones se ejecutan en handlers y muestran feedback (toast).
- Navegacion post-mutacion (`router.back()`, `router.push()`) despues del toast.

---

## 9. Checklist de Nueva Feature

1. **DTO interfaces**: Crear/actualizar interfaces que reflejan el contrato del backend en `src/core/dto/`.
2. **Service**: Agregar metodos al servicio correspondiente (o crear nuevo singleton si es dominio nuevo).
3. **Schema Zod**: Crear schema de validacion para formularios en `src/core/schemas/[feature]/`.
4. **Query keys**: Agregar keys en el archivo centralizado de query keys.
5. **Hooks (TanStack Query)**: Crear `useX()` con `useQuery` y `useCreateX()` / `useUpdateX()` con `useMutation` + invalidacion.
6. **Componentes feature**: Crear display containers stateless en `src/ui/features/[feature]/`.
7. **Pantalla**: Orquestar hooks + componentes. Manejar loading/error/empty states.
8. **Navegacion**: Agregar ruta en el router.

### Anti-patrones Frontend

- NO fetchear datos dentro de componentes feature — eso va en la pantalla via hooks.
- NO usar `useFocusEffect` + `refetch()` como workaround — TanStack Query maneja invalidacion.
- NO guardar server state en Zustand — eso va en TanStack Query.
- NO guardar form state en stores globales — eso va en React Hook Form.
- NO crear organisms o templates vacios solo por completar atomic design.
- NO hacer `axios.get()` directo en componentes o hooks — todo pasa por servicios.
