#!/bin/bash
# Script para crear un proyecto TypeScript con Node y ts-node-dev

echo "Creando proyecto TypeScript + Node.js..."

# 1. Crear carpeta
read -p "Nombre del proyecto: " PROJECT_NAME
mkdir $PROJECT_NAME
cd $PROJECT_NAME

# 2. Inicializar npm
npm init -y

# 3. Instalar dependencias
npm install --save-dev typescript ts-node ts-node-dev @types/node

# 4. Crear tsconfig.json
npx tsc --init

# 5. Crear estructura base
mkdir src
echo "console.log('Hola desde TypeScript');" > src/index.ts

# 6. Agregar scripts al package.json
npx json -I -f package.json -e 'this.scripts={
  "build": "tsc",
  "start": "node dist/index.js",
  "dev": "ts-node-dev --respawn --transpile-only src/index.ts"
}'

# 7. Mostrar resultado
echo "✅ Proyecto creado en $(pwd)"
echo "Ejecuta:"
echo "  cd $PROJECT_NAME"
echo "  npm run dev"
