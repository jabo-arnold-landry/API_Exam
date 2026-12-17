/*
  Warnings:

  - You are about to drop the column `product_id` on the `Orders` table. All the data in the column will be lost.
  - Added the required column `amount_to_pay` to the `Orders` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Orders" DROP COLUMN "product_id",
ADD COLUMN     "amount_to_pay" INTEGER NOT NULL;
