# Guía de Instalación Local - Sistema de Gestión Preescolar

## Requisitos Previos

### 1. Instalar Node.js
- Ve a [nodejs.org](https://nodejs.org)
- Descarga la versión LTS (Long Term Support)
- Ejecuta el instalador y sigue las instrucciones
- Verifica la instalación abriendo una terminal y ejecutando:
  ```bash
  node --version
  npm --version
  ```

### 2. Instalar PostgreSQL

#### En Windows:
- Ve a [postgresql.org/download/windows](https://www.postgresql.org/download/windows/)
- Descarga el instalador oficial
- Durante la instalación:
  - **Puerto**: Deja el puerto por defecto (5432)
  - **Contraseña**: Anota la contraseña del usuario `postgres` (la necesitarás)
  - **Locale**: Puedes usar el predeterminado

#### En macOS:
- Opción 1: Usando Homebrew
  ```bash
  brew install postgresql
  brew services start postgresql
  ```
- Opción 2: Descarga desde [postgresql.org](https://www.postgresql.org/download/macosx/)

#### En Linux (Ubuntu/Debian):
```bash
sudo apt update
sudo apt install postgresql postgresql-contrib
sudo systemctl start postgresql
sudo systemctl enable postgresql
```

### 3. Configurar PostgreSQL

1. **Acceder a PostgreSQL**:
   ```bash
   # En Windows (desde el menú de inicio, busca "SQL Shell (psql)")
   # En macOS/Linux:
   psql -U postgres
   ```

2. **Crear la base de datos**:
   ```sql
   CREATE DATABASE preescolar;
   CREATE USER preescolar_user WITH PASSWORD 'tu_password_aqui';
   GRANT ALL PRIVILEGES ON DATABASE preescolar TO preescolar_user;
   \q
   ```

## Configuración del Proyecto

### 1. Descargar el Código
- Descarga todos los archivos del proyecto desde Replit
- Extrae el archivo en una carpeta, por ejemplo: `C:\preescolar` o `/home/usuario/preescolar`

### 2. Instalar Dependencias
Abre una terminal en la carpeta del proyecto y ejecuta:
```bash
npm install
```

### 3. Configurar Variables de Entorno
Crea un archivo `.env` en la carpeta raíz del proyecto con el siguiente contenido:

```env
# Base de datos
DATABASE_URL=postgresql://preescolar_user:tu_password_aqui@localhost:5432/preescolar

# Sesiones
SESSION_SECRET=mi_clave_secreta_muy_segura_123456

# Desarrollo
NODE_ENV=development

# Auth (para desarrollo local, usa valores de prueba)
REPL_ID=local-dev
REPLIT_DOMAINS=localhost:5000
ISSUER_URL=https://replit.com/oidc
```

**⚠️ IMPORTANTE**: Reemplaza `tu_password_aqui` con la contraseña que configuraste para PostgreSQL.

### 4. Configurar la Base de Datos
Ejecuta las migraciones para crear las tablas:
```bash
npm run db:push
```

### 5. Ejecutar la Aplicación
```bash
npm run dev
```

La aplicación estará disponible en: `http://localhost:5000`

## Solución de Problemas Comunes

### Error de conexión a la base de datos
- Verifica que PostgreSQL esté ejecutándose
- Confirma que la URL de la base de datos en `.env` sea correcta
- Asegúrate de que el usuario y contraseña sean correctos

### Puerto 5000 en uso
Si el puerto 5000 está ocupado, puedes cambiar el puerto editando `server/index.ts` y modificando la línea:
```typescript
const port = process.env.PORT || 5001; // Cambiar a otro puerto
```

### Problemas con npm install
- Asegúrate de tener Node.js versión 18 o superior
- Si hay errores, prueba eliminar `node_modules` y `package-lock.json`, luego ejecuta `npm install` nuevamente

## Comandos Útiles

```bash
# Instalar dependencias
npm install

# Ejecutar en modo desarrollo
npm run dev

# Actualizar esquema de base de datos
npm run db:push

# Ver logs de PostgreSQL (Linux/macOS)
sudo journalctl -u postgresql

# Reiniciar PostgreSQL (Windows)
# Ve a Servicios y busca "postgresql-x64-XX"
```

## Características de la Aplicación

### Módulos Principales:
- **Dashboard**: Estadísticas y resumen general
- **Estudiantes**: Registro y gestión de estudiantes
- **Profesores**: Administración del personal docente
- **Representantes**: Gestión de representantes legales
- **Evaluaciones**: Sistema de evaluaciones cualitativas
- **Mensajes**: Comunicación interna
- **Reportes**: Generación de informes académicos

### Roles de Usuario:
- **Administrador**: Acceso completo al sistema
- **Profesor**: Gestión de estudiantes y evaluaciones
- **Secretario**: Administración académica
- **Representante**: Consulta de información de sus representados
- **Auditor**: Acceso de solo lectura para supervisión

## Notas Importantes

1. **Autenticación**: En desarrollo local, la autenticación de Replit no funcionará completamente. Considera implementar un sistema de login simple para desarrollo.

2. **Datos de Prueba**: Una vez que la aplicación esté funcionando, puedes agregar datos de prueba desde la interfaz web.

3. **Backup**: Siempre haz respaldos de tu base de datos antes de hacer cambios importantes:
   ```bash
   pg_dump -U preescolar_user preescolar > backup.sql
   ```

4. **Producción**: Para un entorno de producción, considera usar servicios de base de datos en la nube como Neon, Supabase, o AWS RDS.