-- CreateEnum
CREATE TYPE "UserRole" AS ENUM ('USER', 'ADMIN');

-- AlterTable
ALTER TABLE "Posts" ADD COLUMN     "role" "UserRole" NOT NULL DEFAULT 'USER';
