require('dotenv').config({ path: require('node:path').resolve(__dirname, '../.env') });
const bcrypt = require('bcryptjs');
const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

async function main() {
  const email = process.env.ADMIN_EMAIL;
  const password = process.env.ADMIN_PASSWORD;
  if (!email || !password) {
    throw new Error('Set ADMIN_EMAIL and ADMIN_PASSWORD before running the seed.');
  }
  if (password.length < 8) {
    throw new Error('ADMIN_PASSWORD must be at least 8 characters.');
  }

  await prisma.user.upsert({
    where: { email: email.toLowerCase() },
    update: {},
    create: {
      fullName: process.env.ADMIN_FULL_NAME || 'FitZone Administrator',
      email: email.toLowerCase(),
      passwordHash: await bcrypt.hash(password, 12),
      role: 'ADMIN',
    },
  });

  await prisma.setting.upsert({
    where: { id: 'singleton' },
    update: {},
    create: {
      id: 'singleton',
      gymName: 'FitZone',
      phone: '+251 911 123 456',
      email: 'info@fitzone.com',
      address: 'Addis Ababa, Ethiopia',
      hours: 'Mon - Fri: 6:00 AM - 10:00 PM',
    },
  });

  const programSeeds = [
    ['Strength Training', 'Strength', 'Lift with proper technique and progressive plans to build real strength and muscle.', '60 min', 'Intermediate', '/images/program_strength.jpg'],
    ['Cardio', 'Cardio', 'Treadmills, bikes and rowers to boost your stamina and heart health.', '45 min', 'Beginner', '/images/program_cardio.jpg'],
    ['CrossFit', 'Cardio', 'High-intensity functional workouts that combine power, speed and endurance.', '50 min', 'Advanced', '/images/program_crossfit.jpg'],
    ['Yoga', 'Flexibility', 'Gentle flows and stretches that improve flexibility, balance and focus.', '60 min', 'Beginner', '/images/program_yoga.jpg'],
    ['Personal Training', 'Strength', 'One-on-one sessions with a coach and a plan built just for your goals.', '60 min', 'All Levels', '/images/program_personal.jpg'],
    ['Weight Loss', 'Weight Loss', 'Fat-burning HIIT classes plus simple habits to help you lose weight safely.', '45 min', 'Beginner', '/images/program_weightloss.jpg'],
  ];
  for (const [name, category, description, duration, level, image] of programSeeds) {
    await prisma.program.upsert({
      where: { id: `seed-${name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}` },
      update: {},
      create: { id: `seed-${name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`, name, category, description, duration, level, image },
    });
  }

  const trainerSeeds = [
    ['Michael Johnson', 'Strength Coach', '8 years experience', 'Helps members lift heavier with safe technique and smart programming.', '/images/trainer_michael.jpg'],
    ['Emma Wilson', 'Yoga Instructor', '6 years experience', 'Teaches calm, mindful yoga for flexibility, posture and stress relief.', '/images/trainer_emma.jpg'],
    ['David Brown', 'Personal Trainer', '10 years experience', 'Creates personal plans that fit your body, schedule and goals.', '/images/trainer_david.jpg'],
    ['Sophia Miller', 'Cardio Coach', '5 years experience', 'Brings high energy to every class to boost your endurance.', '/images/trainer_sophia.jpg'],
  ];
  for (const [fullName, specialty, experience, description, image] of trainerSeeds) {
    await prisma.trainer.upsert({
      where: { id: `seed-${fullName.toLowerCase().replace(/[^a-z0-9]+/g, '-')}` },
      update: {},
      create: { id: `seed-${fullName.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`, fullName, specialty, experience, description, image },
    });
  }

  const planSeeds = [
    ['Basic', 30, '19', ['Gym access', 'Locker access', 'Free Wi-Fi']],
    ['Standard', 30, '39', ['Everything in Basic', 'Group classes', 'Fitness assessment', 'Personal workout plan']],
    ['Premium', 30, '69', ['Everything in Standard', 'Personal trainer', 'Nutrition guidance', 'Priority support']],
  ];
  for (const [name, durationDays, price, benefits] of planSeeds) {
    await prisma.membershipPlan.upsert({
      where: { name },
      update: {},
      create: { name, durationDays, price, benefits },
    });
  }

  console.log('FitZone seed completed.');
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
