# VTC Seguridad — Sistema de Gestión Operativa

Sistema interno para **VTC Seguridad**, una empresa de seguridad privada. Centraliza la gestión de clientes, contratos, renovaciones, cotizaciones y solicitudes web.

## Stack tecnológico

| Capa | Tecnología |
|---|---|
| Framework | Next.js 16 (App Router) |
| Base de datos | PostgreSQL + Prisma ORM |
| Autenticación | NextAuth v4 (JWT, roles) |
| Estilos | Tailwind CSS v4 |
| Tablas | TanStack Table v8 |
| Validación | Zod |
| Íconos | Lucide React |
| Fechas | date-fns |

## Módulos

| Ruta | Descripción |
|---|---|
| `/` | Landing público de VTC Seguridad |
| `/login` | Inicio de sesión |
| `/gestion` | Dashboard con KPIs y alertas de renovación |
| `/gestion/clientes` | Registro de clientes (segmento, zona, riesgo) |
| `/gestion/servicios` | Contratos activos por cliente |
| `/gestion/renovaciones` | Panel de vencimientos y renovaciones críticas |
| `/gestion/cotizaciones` | Generador de propuestas técnicas |
| `/gestion/solicitudes` | Bandeja de solicitudes desde el sitio web |

## Modelo de dominio

- **User** — staff con roles `ADMIN | COMMERCIAL | OPERATOR`
- **Client** — clientes con segmento (hogar/retail/industria/viñedo), zona y nivel de riesgo
- **Contract** — contratos con estado `ACTIVE | EXPIRING | EXPIRED | SUSPENDED`
- **RenewalHistory** — historial de eventos de renovación
- **Quote + QuoteItem** — cotizaciones con ítems de servicio
- **ServiceRequest** — solicitudes entrantes del sitio público

## Instalación

```bash
# 1. Instalar dependencias
npm install

# 2. Configurar variables de entorno
cp .env.example .env
# Editar .env con tus valores

# 3. Generar cliente Prisma
npx prisma generate

# 4. Aplicar esquema a la base de datos
npx prisma migrate dev
# o para prototyping rápido:
npx prisma db push

# 5. Iniciar en desarrollo
npm run dev
```

## Variables de entorno

```env
DATABASE_URL="postgresql://user:password@host:5432/vtc_gestion"
NEXTAUTH_SECRET="tu-secreto-seguro"
NEXTAUTH_URL="http://localhost:3000"
```

## Comandos útiles

```bash
npm run dev          # Servidor de desarrollo
npm run build        # Build de producción
npm run lint         # Linter ESLint

npx prisma studio    # GUI de base de datos
npx prisma generate  # Regenerar cliente tras cambios en schema
npx prisma migrate deploy  # Aplicar migraciones en producción
```

## API pública

**POST** `/api/requests` — recibe solicitudes desde el sitio web de VTC Seguridad.

```json
{
  "name": "Juan Pérez",
  "phone": "+56987654321",
  "zone": "Santiago",
  "segment": "Hogar",
  "serviceRequested": "Monitoreo Alarma",
  "message": "Mensaje opcional"
}
```

La entrada es validada con Zod antes de escribir a la base de datos.

---

Desarrollado para **VTC Seguridad** — Uso interno confidencial.
