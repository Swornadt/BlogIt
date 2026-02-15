const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // 1. Create a Demo User (Mocking a Clerk User)
  const demoUser = await prisma.user.upsert({
    where: { clerkUserId: 'user_demo_123' },
    update: {},
    create: {
      clerkUserId: 'user_demo_123',
      email: 'demo@example.com',
      name: 'Demo Author',
      imageUrl: 'https://ui-avatars.com/api/?name=Demo+Author',
    },
  });

  // 2. Create an Article
  const article = await prisma.Article.create({
    data: {
      title: 'The Future of Web Development in 2026',
      content: 'Next.js 15 and Prisma 7 are changing the game...',
      category: 'Technology',
      featuredImage: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f',
      authorId: demoUser.id,
    },
  });

  // 3. Create a Comment
  await prisma.comment.create({
    data: {
      body: 'This is a great read! Thanks for sharing.',
      authorId: demoUser.id,
      articleId: article.id,
    },
  });

  // 4. Create a Like
  await prisma.like.create({
    data: {
      userId: demoUser.id,
      articleId: article.id,
    },
  });

  console.log('✅ Seeding finished successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });