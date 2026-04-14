require("dotenv").config();
const mongoose = require("mongoose");
const Project = require("../models/Project");

const projects = [
  {
    title: "Micro-Loan Connect",
    description:
      "Peer-to-peer microloan platform for underserved communities. Supporting Financial Inclusion under SDG Goal: No Poverty. Enables small loans between individuals with secure transaction handling, automated repayment tracking, and impact analytics dashboard.",
    techStack: [
      "MongoDB",
      "Express.js",
      "React.js",
      "Node.js",
      "Spring Boot",
      "PostgreSQL",
      "WebSocket",
      "JWT Auth"
    ],
    githubUrl: "https://github.com/SamaraweeraSachini/microloan-connect",
    liveUrl: "",
    imageUrl: "/projects/microloan.jpg",
    featured: true,
    status: "completed",
  },
  {
    title: "Smart Healthcare Appointment & Telemedicine Platform",
    description:
      "A comprehensive telemedicine platform using Microservices architecture with Docker and Kubernetes. Features appointment scheduling, video consultations, electronic health records, prescription management, and real-time doctor availability tracking.",
    techStack: [
      "Spring Boot",
      "Docker",
      "Kubernetes",
      "React.js",
      "MongoDB",
      "WebRTC",
      "Redis"
    ],
    githubUrl: "https://github.com/SamaraweeraSachini/smart-healthcare",
    liveUrl: "",
    imageUrl: "/projects/healthcare.jpg",
    featured: true,
    status: "completed",
  },
  {
    title: "Emergency Incident Dispatch & Operations Management System",
    description:
      "A real-time emergency response platform designed to manage incidents from triage to resolution through secure role-based workflows, audit trails, SLA breach detection, escalation logic, and live operational dashboards.",
    techStack: [
      "Java",
      "Spring Boot",
      "Spring Security (JWT)",
      "PostgreSQL",
      "REST APIs",
      "WebSocket",
      "Docker"
    ],
    githubUrl: "",
    liveUrl: "",
    imageUrl: "/projects/emergency.jpg",
    featured: true,
    status: "completed",
  },
  {
    title: "Smart Waste Monitoring & Route Optimization Platform",
    description:
      "A smart waste management platform with IoT telemetry simulation, live fill-level tracking, overflow monitoring, urgency-aware mapping, and route optimization workflows supported by real-time dashboard updates. (Currently in progress - adding ML predictions)",
    techStack: [
      "Java",
      "Node.js",
      "PostgreSQL",
      "REST APIs",
      "WebSocket",
      "Leaflet.js",
      "Chart.js",
      "TensorFlow.js"
    ],
    githubUrl: "",
    liveUrl: "",
    imageUrl: "/projects/smartwaste.jpg",
    featured: true,
    status: "ongoing",
  },
  {
    title: "Royal Bakes — Online Delivery & Reservation System",
    description:
      "A MERN-based web application for online ordering and table reservations featuring calendar-based booking, real-time availability updates, admin reservation workflows, MongoDB-based booking records, and SMS-powered customer notifications.",
    techStack: [
      "MongoDB",
      "Express.js",
      "React.js",
      "Node.js",
      "REST APIs",
      "SMS Gateway API"
    ],
    githubUrl: "",
    liveUrl: "",
    imageUrl: "/projects/royalbakes.jpg",
    featured: false,
    status: "completed",
  },
  {
    title: "Smart Hospital Patient Flow & Resource Management System",
    description:
      "A hospital operations system focused on triage-based queues, ward and bed occupancy tracking, doctor assignment workflows, and analytics dashboards for wait times, flow, and resource utilization.",
    techStack: [
      "Java",
      "Spring Boot",
      "Spring Security (JWT)",
      "PostgreSQL",
      "React",
      "WebSocket",
      "REST APIs"
    ],
    githubUrl: "",
    liveUrl: "",
    imageUrl: "/projects/hospital.jpg",
    featured: false,
    status: "completed",
  },
  {
    title: "Online Event Planning System",
    description:
      "A Java MVC web application that supports end-to-end CRUD for users and events, session handling, validation, dynamic data loading, and reliable persistence through JDBC and MySQL integration.",
    techStack: [
      "Java",
      "MVC",
      "OOP",
      "JSP",
      "MySQL",
      "JDBC"
    ],
    githubUrl: "",
    liveUrl: "",
    imageUrl: "/projects/eventplanning.jpg",
    featured: false,
    status: "completed",
  },
];

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to MongoDB");
    
    await Project.deleteMany();
    console.log("Deleted existing projects");
    
    await Project.insertMany(projects);
    console.log(`Successfully seeded ${projects.length} projects`);
    
    process.exit();
  } catch (error) {
    console.error("Seeding failed:", error.message);
    process.exit(1);
  }
};

seedData();