require("dotenv").config();
const bcrypt = require("bcryptjs");
const mongoose = require("mongoose");
const { connectDB } = require("./config/db");
const User = require("./models/User");
const Worker = require("./models/Worker");
const Review = require("./models/Review");

const SEED_WORKERS = [
  {
    name: "Rajesh Kumar",
    email: "rajesh@hiresphere.dev",
    service: "Plumber",
    city: "Mumbai",
    area: "Andheri West",
    phone: "+91 98200 11111",
    hourlyRate: 350,
    yearsExperience: 8,
    skills: ["Leak Repair", "Pipe Fitting", "Bathroom Fittings"],
    rating: 4.7,
    reviewsCount: 24,
    bio: "Experienced plumber serving Mumbai for 8+ years. Specialised in residential repairs and bathroom installations.",
  },
  {
    name: "Anita Sharma",
    email: "anita@workmatch.dev",
    service: "Electrician",
    city: "Mumbai",
    area: "Bandra East",
    phone: "+91 98200 22222",
    hourlyRate: 400,
    yearsExperience: 6,
    skills: ["Wiring", "Switchboards", "Inverter Setup"],
    rating: 4.9,
    reviewsCount: 41,
    bio: "Certified electrician for homes and small offices. Same-day service for emergencies.",
  },
  {
    name: "Suresh Patil",
    email: "suresh@workmatch.dev",
    service: "Carpenter",
    city: "Pune",
    area: "Kothrud",
    phone: "+91 98200 33333",
    hourlyRate: 300,
    yearsExperience: 12,
    skills: ["Furniture Repair", "Modular Kitchen", "Doors & Windows"],
    rating: 4.6,
    reviewsCount: 18,
    bio: "Custom woodwork and furniture repair. Quality finish guaranteed.",
  },
  {
    name: "Priya Nair",
    email: "priya@workmatch.dev",
    service: "Painter",
    city: "Bangalore",
    area: "Koramangala",
    phone: "+91 98200 44444",
    hourlyRate: 280,
    yearsExperience: 5,
    skills: ["Interior Painting", "Texture Work", "Waterproof Coating"],
    rating: 4.8,
    reviewsCount: 33,
    bio: "Clean, on-time, mess-free painting work for homes and offices.",
  },
  {
    name: "Mohammed Iqbal",
    email: "iqbal@workmatch.dev",
    service: "AC Technician",
    city: "Delhi",
    area: "Saket",
    phone: "+91 98200 55555",
    hourlyRate: 450,
    yearsExperience: 9,
    skills: ["AC Service", "Gas Refill", "Installation"],
    rating: 4.5,
    reviewsCount: 27,
    bio: "Split & window AC service, repair and installation. All major brands.",
  },
  {
    name: "Lakshmi Iyer",
    email: "lakshmi@workmatch.dev",
    service: "Cleaner",
    city: "Bangalore",
    area: "Indiranagar",
    phone: "+91 98200 66666",
    hourlyRate: 220,
    yearsExperience: 4,
    skills: ["Deep Cleaning", "Sofa Cleaning", "Kitchen Cleaning"],
    rating: 4.7,
    reviewsCount: 52,
    bio: "Reliable home and office cleaning with eco-friendly products.",
  },
];

async function run() {
  await connectDB();
  if (mongoose.connection.readyState !== 1) {
    console.error("Cannot seed: not connected to MongoDB.");
    process.exit(1);
  }

  console.log("[seed] clearing collections...");
  await Promise.all([
    User.deleteMany({}),
    Worker.deleteMany({}),
    Review.deleteMany({}),
  ]);

  console.log("[seed] creating demo customer...");
  const customer = await User.create({
    name: "Demo Customer",
    email: "customer@workmatch.dev",
    passwordHash: await bcrypt.hash("password123", 10),
    role: "customer",
    phone: "+91 99000 00000",
  });

  console.log("[seed] creating workers...");
  for (const w of SEED_WORKERS) {
    const user = await User.create({
      name: w.name,
      email: w.email,
      passwordHash: await bcrypt.hash("password123", 10),
      role: "worker",
      phone: w.phone,
    });
    const worker = await Worker.create({ ...w, user: user._id });

    await Review.create({
      worker: worker._id,
      customer: customer._id,
      customerName: customer.name,
      rating: 5,
      comment: "Punctual and very professional. Highly recommended!",
    });
  }

  console.log("[seed] done.");
  console.log("Login as customer:  customer@workmatch.dev / password123");
  console.log("Login as worker:    rajesh@workmatch.dev   / password123");
  await mongoose.connection.close();
  process.exit(0);
}

run().catch((err) => {
  console.error("[seed] failed:", err);
  process.exit(1);
});
