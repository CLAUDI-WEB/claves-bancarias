# Transportador de Llaves - Guia de instalacion y ejecucion

## 1. Instalar herramientas base

- Git
- Node.js LTS (recomendado Node 20.19 o superior)
- Npm viene incluido con Node.js
- Opcional: VS Code

## 2. Configurar acceso a Bitbucket

- Si el repo es privado, usa usuario de Bitbucket + App Password.
- En Windows conviene tener activo Git Credential Manager para que guarde credenciales.

## 3. Clonar el repositorio

```bash
git clone https://claudiocea@bitbucket.org/magnet-cl/transportador-de-llaves.git
cd transportador-de-llaves
```

## 4. Instalar dependencias

```bash
npm ci
```

Si falla por lockfile, usa:

```bash
npm install
```

## 5. Levantar en desarrollo

```bash
npm run dev
```

Abrir la URL que muestra la terminal (normalmente http://localhost:5173).

## 6. Validar que todo compila

```bash
npm run build
npm run preview
```

## 7. Actualizar cuando haya cambios nuevos

```bash
git pull --rebase origin main
npm ci
npm run dev
```

Si quieres, te dejo un script de PowerShell para que en el otro PC hagas todo con un solo comando.
