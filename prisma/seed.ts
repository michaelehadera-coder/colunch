import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding database...");

  const company = await prisma.company.create({
    data: {
      name: "Commercial Bank of Ethiopia",
      corporateCode: "CBE-2024",
      deliveryAddress: "Bole Road, Addis Ababa, Ethiopia",
      allowancePerEmployee: 250.0,
    },
  });

  const company2 = await prisma.company.create({
    data: {
      name: "Safaricom Ethiopia",
      corporateCode: "SAFI-2024",
      deliveryAddress: "Addis Ababa, Bole Atlas Area",
      allowancePerEmployee: 300.0,
    },
  });

  const adminPassword = await bcrypt.hash("admin123", 12);
  const empPassword = await bcrypt.hash("emp123", 12);

  const admin = await prisma.user.create({
    data: {
      email: "admin@cbe.com",
      passwordHash: adminPassword,
      firstName: "Abebe",
      lastName: "Kebede",
      role: "COMPANY_ADMIN",
      companyId: company.id,
    },
  });

  const employees = [
    { email: "meron@cbe.com", firstName: "Meron", lastName: "Tesfaye" },
    { email: "daniel@cbe.com", firstName: "Daniel", lastName: "Bekele" },
    { email: "hanna@cbe.com", firstName: "Hanna", lastName: "Girma" },
    { email: "yohannes@cbe.com", firstName: "Yohannes", lastName: "Alemayehu" },
    { email: "fatuma@cbe.com", firstName: "Fatuma", lastName: "Ahmed" },
  ];

  for (const emp of employees) {
    await prisma.user.create({
      data: {
        email: emp.email,
        passwordHash: empPassword,
        firstName: emp.firstName,
        lastName: emp.lastName,
        role: "EMPLOYEE",
        companyId: company.id,
      },
    });
  }

  const safaricomAdmin = await prisma.user.create({
    data: {
      email: "admin@safaricom.com",
      passwordHash: adminPassword,
      firstName: "Kofi",
      lastName: "Asante",
      role: "COMPANY_ADMIN",
      companyId: company2.id,
    },
  });

  await prisma.user.create({
    data: {
      email: "employee@safaricom.com",
      passwordHash: empPassword,
      firstName: "Aisha",
      lastName: "Mohammed",
      role: "EMPLOYEE",
      companyId: company2.id,
    },
  });

  const vendor1 = await prisma.vendorRestaurant.create({
    data: {
      name: "Addis Kitchen",
      cuisineType: "Ethiopian",
      contactEmail: "orders@addiskitchen.com",
    },
  });

  const vendor2 = await prisma.vendorRestaurant.create({
    data: {
      name: "Green Bowl Co.",
      cuisineType: "Healthy & Salads",
      contactEmail: "catering@greenbowl.com",
    },
  });

  const vendor3 = await prisma.vendorRestaurant.create({
    data: {
      name: "Urban Wok",
      cuisineType: "Asian Fusion",
      contactEmail: "bulk@urbanwok.com",
    },
  });

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const cutoff = new Date(today);
  cutoff.setHours(10, 0, 0, 0);

  const menu1 = await prisma.lunchMenu.create({
    data: {
      vendorRestaurantId: vendor1.id,
      activeDate: today,
      description: "Traditional Ethiopian cuisine with a modern twist",
    },
  });

  const menu2 = await prisma.lunchMenu.create({
    data: {
      vendorRestaurantId: vendor2.id,
      activeDate: today,
      description: "Fresh, healthy bowls and salads",
    },
  });

  const menu3 = await prisma.lunchMenu.create({
    data: {
      vendorRestaurantId: vendor3.id,
      activeDate: today,
      description: "Pan-Asian flavors",
    },
  });

  const meal1 = await prisma.mealItem.create({
    data: {
      lunchMenuId: menu1.id,
      name: "Doro Wat with Injera",
      description: "Spicy chicken stew with traditional injera bread and sides",
      price: 180.0,
      nutritionalTags: "High Protein, Spicy",
      isGlutenFree: false,
    },
  });

  await prisma.mealItem.create({
    data: {
      lunchMenuId: menu1.id,
      name: "Kitfo Special",
      description: "Minced raw beef seasoned with mitmita, served with kocho",
      price: 220.0,
      nutritionalTags: "High Protein, Iron-rich",
      isGlutenFree: true,
    },
  });

  await prisma.mealItem.create({
    data: {
      lunchMenuId: menu1.id,
      name: "Misir Wot Bowl",
      description: "Red lentil stew with rice and gomen",
      price: 140.0,
      nutritionalTags: "High Fiber, Vegan",
      isVegetarian: true,
      isVegan: true,
      isGlutenFree: true,
    },
  });

  await prisma.mealItem.create({
    data: {
      lunchMenuId: menu2.id,
      name: "Grilled Chicken Power Bowl",
      description: "Quinoa, grilled chicken, avocado, roasted vegetables",
      price: 250.0,
      nutritionalTags: "High Protein, Low Carb",
      isGlutenFree: true,
    },
  });

  await prisma.mealItem.create({
    data: {
      lunchMenuId: menu2.id,
      name: "Vegan Buddha Bowl",
      description: "Chickpeas, sweet potato, tahini dressing, mixed greens",
      price: 200.0,
      nutritionalTags: "High Fiber, Balanced",
      isVegetarian: true,
      isVegan: true,
      isGlutenFree: true,
    },
  });

  await prisma.mealItem.create({
    data: {
      lunchMenuId: menu2.id,
      name: "Caesar Salad with Salmon",
      description: "Fresh romaine, parmesan, grilled salmon, house-made dressing",
      price: 280.0,
      nutritionalTags: "Omega-3, High Protein",
      isGlutenFree: false,
    },
  });

  await prisma.mealItem.create({
    data: {
      lunchMenuId: menu3.id,
      name: "Spicy Chicken Teriyaki Bowl",
      description: "Teriyaki glazed chicken, jasmine rice, edamame, pickled ginger",
      price: 230.0,
      nutritionalTags: "High Protein, Balanced",
    },
  });

  await prisma.mealItem.create({
    data: {
      lunchMenuId: menu3.id,
      name: "Vegetable Pad Thai",
      description: "Rice noodles, tofu, peanuts, lime, bean sprouts",
      price: 190.0,
      nutritionalTags: "Light, Low Calorie",
      isVegetarian: true,
      isVegan: true,
    },
  });

  await prisma.lunchPool.create({
    data: {
      companyId: company.id,
      activeDate: today,
      cutoffTime: cutoff,
      status: "OPEN",
    },
  });

  await prisma.lunchPool.create({
    data: {
      companyId: company2.id,
      activeDate: today,
      cutoffTime: cutoff,
      status: "OPEN",
    },
  });

  const cbePool = await prisma.lunchPool.findUnique({
    where: {
      companyId_activeDate: {
        companyId: company.id,
        activeDate: today,
      },
    },
  });

  if (cbePool) {
    const empUsers = await prisma.user.findMany({
      where: { companyId: company.id, role: "EMPLOYEE" },
    });

    const meals = [meal1.id];

    for (let i = 0; i < Math.min(empUsers.length, 3); i++) {
      await prisma.employeeOrder.create({
        data: {
          userId: empUsers[i].id,
          lunchPoolId: cbePool.id,
          mealItemId: meals[0],
          customNotes: i === 0 ? "Extra spicy please" : i === 1 ? "No onions" : null,
          isSubsidized: true,
          paymentMethod: "CORPORATE_SUBSIDY",
          status: "PLACED",
        },
      });
    }
  }

  console.log("Seed complete!");
  console.log("─── Test Credentials ───");
  console.log("Company Code: CBE-2024");
  console.log("Admin: admin@cbe.com / admin123");
  console.log("Employee: meron@cbe.com / emp123");
  console.log("───");
  console.log("Company Code: SAFI-2024");
  console.log("Admin: admin@safaricom.com / admin123");
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
