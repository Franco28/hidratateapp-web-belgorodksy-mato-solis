-- Tablas para HidratateApp.
CREATE TYPE "Rol" AS ENUM ('administrador', 'usuario');

CREATE TABLE "Usuario" (
    "id" UUID NOT NULL,
    "nombre" VARCHAR(60) NOT NULL,
    "correo" VARCHAR(120) NOT NULL,
    "contrasena" VARCHAR(255) NOT NULL,
    "rol" "Rol" NOT NULL DEFAULT 'usuario',
    "activo" BOOLEAN NOT NULL DEFAULT true,
    "meta" INTEGER NOT NULL DEFAULT 2000,
    "recordatorios" BOOLEAN NOT NULL DEFAULT false,
    "minutosRecordatorio" INTEGER NOT NULL DEFAULT 60,
    CONSTRAINT "Usuario_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "Consumo" (
    "id" UUID NOT NULL,
    "usuarioId" UUID NOT NULL,
    "cantidad" INTEGER NOT NULL,
    "fecha" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "Consumo_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "Usuario_correo_key" ON "Usuario"("correo");
CREATE INDEX "Consumo_usuarioId_fecha_idx" ON "Consumo"("usuarioId", "fecha");
ALTER TABLE "Consumo" ADD CONSTRAINT "Consumo_usuarioId_fkey" FOREIGN KEY ("usuarioId") REFERENCES "Usuario"("id") ON DELETE CASCADE ON UPDATE CASCADE;
