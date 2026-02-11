# Nuxt Supabase Auth

Aplikasi starter Nuxt.js dengan autentikasi Supabase, Prisma ORM, dan Tailwind CSS.

## Fitur

- ✅ Autentikasi dengan Supabase (Login, Register, Logout)
- ✅ Login dengan Google OAuth
- ✅ Verifikasi email
- ✅ Reset password
- ✅ Protected routes dengan middleware
- ✅ Prisma ORM untuk database
- ✅ Tailwind CSS untuk styling
- ✅ TypeScript support

## Tech Stack

- **Framework**: Nuxt 4
- **Auth**: Supabase Auth
- **Database**: PostgreSQL (Supabase) + Prisma ORM
- **Styling**: Tailwind CSS
- **Language**: TypeScript

## Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Setup Environment Variables

Copy file `.env.example` ke `.env` dan isi dengan kredensial Supabase Anda:

```bash
cp .env.example .env
```

Edit file `.env`:

```env
# Supabase Configuration (dari Supabase Dashboard > Settings > API)
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_KEY=your-anon-key

# Database (dari Supabase Dashboard > Settings > Database)
DATABASE_URL=postgresql://postgres:password@db.your-project.supabase.co:5432/postgres?pgbouncer=true
DIRECT_URL=postgresql://postgres:password@db.your-project.supabase.co:5432/postgres
```

### 3. Setup Database

Generate Prisma client dan push schema ke database:

```bash
npm run db:generate
npm run db:push
```

### 4. (Opsional) Setup Trigger untuk Auto-create Profile

Jalankan SQL berikut di Supabase SQL Editor untuk membuat profile otomatis saat user register:

```sql
-- Function untuk membuat profile
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public."Profile" (id, email, name)
  VALUES (
    gen_random_uuid(),
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'name', split_part(NEW.email, '@', 1))
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger saat user baru dibuat
CREATE OR REPLACE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();
```

### 5. (Opsional) Setup Google OAuth

Untuk mengaktifkan login dengan Google:

1. Buka [Google Cloud Console](https://console.cloud.google.com/)
2. Buat project baru atau pilih project yang ada
3. Pergi ke **APIs & Services > Credentials**
4. Klik **Create Credentials > OAuth client ID**
5. Pilih **Web application**
6. Tambahkan **Authorized redirect URIs**:
   - `https://your-project.supabase.co/auth/v1/callback`
7. Copy **Client ID** dan **Client Secret**
8. Buka **Supabase Dashboard > Authentication > Providers**
9. Enable **Google** dan paste Client ID & Client Secret

## Development

Jalankan development server:

```bash
npm run dev
```

Aplikasi akan berjalan di `http://localhost:3000`

## Halaman yang Tersedia

| Route             | Deskripsi                       |
| ----------------- | ------------------------------- |
| `/`               | Home page                       |
| `/login`          | Halaman login                   |
| `/register`       | Halaman registrasi              |
| `/dashboard`      | Dashboard (protected)           |
| `/confirm`        | Callback untuk verifikasi email |
| `/reset-password` | Halaman reset password          |

## API Endpoints

| Method | Endpoint       | Deskripsi                    |
| ------ | -------------- | ---------------------------- |
| GET    | `/api/profile` | Ambil profil user yang login |
| PUT    | `/api/profile` | Update profil user           |

## Struktur Folder

```
├── app/
│   ├── assets/css/        # Tailwind CSS
│   ├── layouts/           # Layout components
│   ├── middleware/        # Route middleware
│   ├── pages/             # Halaman aplikasi
│   └── types/             # TypeScript types
├── prisma/
│   └── schema.prisma      # Database schema
├── server/
│   └── api/               # API routes
└── nuxt.config.ts         # Nuxt configuration
```

## Scripts

```bash
npm run dev          # Development server
npm run build        # Build production
npm run preview      # Preview production build
npm run db:generate  # Generate Prisma client
npm run db:push      # Push schema ke database
npm run db:migrate   # Jalankan migration
```

## License

MIT

# yarn

yarn build

# bun

bun run build

````

Locally preview production build:

```bash
# npm
npm run preview

# pnpm
pnpm preview

# yarn
yarn preview

# bun
bun run preview
````

Check out the [deployment documentation](https://nuxt.com/docs/getting-started/deployment) for more information.
