import 'dotenv/config'
import { PrismaClient } from '@prisma/client'
import { PrismaPg } from '@prisma/adapter-pg'

const connectionString = process.env.DATABASE_URL
if (!connectionString) {
  throw new Error("DATABASE_URL is not set in .env")
}

const adapter = new PrismaPg({ connectionString })
const prisma = new PrismaClient({ adapter })

const categories = [
  { name: 'Seeds', slug: 'seeds' },
  { name: 'Fertilizers', slug: 'fertilizers' },
  { name: 'Herbicides', slug: 'herbicides' },
  { name: 'Insecticides', slug: 'insecticides' },
  { name: 'Fungicides', slug: 'fungicides' },
  { name: 'Animal Feeds', slug: 'animal-feeds' },
  { name: 'Veterinary', slug: 'veterinary' },
  { name: 'Poultry', slug: 'poultry' },
  { name: 'Irrigation', slug: 'irrigation' },
  { name: 'Tools', slug: 'tools' },
  { name: 'Accessories', slug: 'accessories' },
]

const dummyProducts = [
  // Seeds
  { name: 'Hybrid Maize Seed (DK 8031)', category: 'seeds', price: 3500, stock: 50 },
  { name: 'Hybrid Maize Seed (Pioneer 30G19)', category: 'seeds', price: 3800, stock: 40 },
  { name: 'Beans Seed (Nyota)', category: 'seeds', price: 1200, stock: 100 },
  { name: 'Kale Seed (Sukuma Wiki)', category: 'seeds', price: 400, stock: 200 },
  { name: 'Tomato Seed (Anna F1)', category: 'seeds', price: 2500, stock: 30 },
  // Fertilizers
  { name: 'DAP Fertilizer 50kg', category: 'fertilizers', price: 3200, stock: 150 },
  { name: 'CAN Fertilizer 50kg', category: 'fertilizers', price: 2800, stock: 120 },
  { name: 'Urea Fertilizer 50kg', category: 'fertilizers', price: 3000, stock: 80 },
  { name: 'NPK 17:17:17 50kg', category: 'fertilizers', price: 3400, stock: 90 },
  // Herbicides
  { name: 'Roundup Herbicide 1L', category: 'herbicides', price: 850, stock: 60 },
  { name: 'Weedmaster 1L', category: 'herbicides', price: 950, stock: 45 },
  { name: 'Select Herbicide 1L', category: 'herbicides', price: 1100, stock: 50 },
  // Insecticides
  { name: 'Actara 25WG (10g)', category: 'insecticides', price: 600, stock: 100 },
  { name: 'Karate Insecticide 1L', category: 'insecticides', price: 1200, stock: 70 },
  { name: 'Duduthrin 1L', category: 'insecticides', price: 800, stock: 80 },
  // Fungicides
  { name: 'Ridomil Gold 1kg', category: 'fungicides', price: 1500, stock: 40 },
  { name: 'Score Fungicide 1L', category: 'fungicides', price: 1800, stock: 35 },
  // Animal Feeds
  { name: 'Dairy Meal 50kg', category: 'animal-feeds', price: 2400, stock: 100 },
  { name: 'Layer Mash 50kg', category: 'animal-feeds', price: 2800, stock: 80 },
  { name: 'Grower Mash 50kg', category: 'animal-feeds', price: 2700, stock: 60 },
  // Veterinary
  { name: 'Multivitamin Injection 100ml', category: 'veterinary', price: 450, stock: 50 },
  { name: 'Deworming Pills (10 tabs)', category: 'veterinary', price: 300, stock: 120 },
  // Poultry
  { name: 'Chick Starter Feed 50kg', category: 'poultry', price: 2900, stock: 70 },
  { name: 'Poultry Drinker (5L)', category: 'poultry', price: 800, stock: 40 },
  // Irrigation
  { name: 'Drip Kit (Half Acre)', category: 'irrigation', price: 15000, stock: 10 },
  { name: 'Water Pump (2HP)', category: 'irrigation', price: 22000, stock: 5 },
  // Tools
  { name: 'Jembe (Hand Hoe)', category: 'tools', price: 450, stock: 100 },
  { name: 'Sprayer 16L Backpack', category: 'tools', price: 3500, stock: 30 },
  { name: 'Panga (Machete)', category: 'tools', price: 350, stock: 150 },
  // Accessories
  { name: 'Gloves (Pair)', category: 'accessories', price: 150, stock: 200 },
  { name: 'Gum Boots', category: 'accessories', price: 850, stock: 60 },
]

async function main() {
  console.log('Seeding database...')

  // 1. Create Categories
  const categoryMap: Record<string, string> = {}
  for (const cat of categories) {
    const created = await prisma.productCategory.upsert({
      where: { slug: cat.slug },
      update: {},
      create: cat,
    })
    categoryMap[cat.slug] = created.id
  }
  console.log(`✅ Created ${categories.length} categories`)

  // 2. Create Products
  for (const prod of dummyProducts) {
    const slug = prod.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')
    await prisma.product.upsert({
      where: { slug },
      update: {},
      create: {
        name: prod.name,
        slug,
        price: prod.price,
        stock: prod.stock,
        description: 'Placeholder product description. Premium agricultural input.',
        categoryId: categoryMap[prod.category],
      },
    })
  }
  console.log(`✅ Created ${dummyProducts.length} products`)

  // 3. Create a Default Admin User
  await prisma.user.upsert({
    where: { email: 'admin@kabrasagrovet.co.ke' },
    update: {},
    create: {
      name: 'Kabras Admin',
      email: 'admin@kabrasagrovet.co.ke',
      role: 'ADMIN',
      passwordHash: 'placeholder_hash_to_be_replaced_later',
    },
  })
  console.log('✅ Created Admin User')

  console.log('Seeding complete!')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })