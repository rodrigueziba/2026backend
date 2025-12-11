-- CreateEnum
CREATE TYPE "Estado" AS ENUM ('PENDIENTE', 'APROBADO', 'RECHAZADO');

-- AlterTable
ALTER TABLE "Perfil" ADD COLUMN     "imagenPerfil" TEXT,
ADD COLUMN     "reel" TEXT;

-- AlterTable
ALTER TABLE "Prestador" ADD COLUMN     "telefono" TEXT;

-- CreateTable
CREATE TABLE "Contratante" (
    "id" SERIAL NOT NULL,
    "usuarioId" INTEGER NOT NULL,
    "nombre" TEXT NOT NULL,
    "pais" TEXT NOT NULL,
    "telefono" TEXT,
    "idiomas" TEXT[],

    CONSTRAINT "Contratante_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Locacion" (
    "id" SERIAL NOT NULL,
    "nombre" TEXT NOT NULL,
    "ciudad" TEXT NOT NULL,
    "descripcion" TEXT,
    "direccion" TEXT,
    "latitud" DOUBLE PRECISION NOT NULL,
    "longitud" DOUBLE PRECISION NOT NULL,
    "jurisdiccion" TEXT,
    "categorias" TEXT[],
    "imagenes" TEXT[],
    "sitioWeb" TEXT,
    "estado" "Estado" NOT NULL DEFAULT 'PENDIENTE',
    "creadoPorId" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Locacion_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Contratante_usuarioId_key" ON "Contratante"("usuarioId");

-- AddForeignKey
ALTER TABLE "Contratante" ADD CONSTRAINT "Contratante_usuarioId_fkey" FOREIGN KEY ("usuarioId") REFERENCES "Usuario"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Locacion" ADD CONSTRAINT "Locacion_creadoPorId_fkey" FOREIGN KEY ("creadoPorId") REFERENCES "Usuario"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
