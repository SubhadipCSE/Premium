import mongoose from "mongoose";
import dotenv from "dotenv";
import Course from "../models/Course.js";
import { connectDB } from "../config/db.js";

dotenv.config();
await connectDB();

const courses = [

/* Programming */
{ title:"C Programming Mastery",description:"Complete C from beginner to expert",instructor:"Premium Faculty",duration:"3 Months",category:"Programming"},
{ title:"C++ Advanced Concepts",description:"Modern C++ engineering",instructor:"Premium Faculty",duration:"3 Months",category:"Programming"},
{ title:"Java Bootcamp",description:"Enterprise Java development",instructor:"Premium Faculty",duration:"4 Months",category:"Programming"},
{ title:"Python Professional",description:"Python for real world projects",instructor:"Premium Faculty",duration:"4 Months",category:"Programming"},
{ title:"Data Structures & Algorithms",description:"DSA interview mastery",instructor:"Premium Faculty",duration:"5 Months",category:"Programming"},
{ title:"Competitive Programming",description:"Codeforces level training",instructor:"Premium Faculty",duration:"6 Months",category:"Programming"},
{ title:"Object Oriented Programming",description:"OOP deep dive",instructor:"Premium Faculty",duration:"2 Months",category:"Programming"},

/* Web */
{ title:"HTML5 & CSS3 Pro",description:"Modern web layout",instructor:"Premium Faculty",duration:"1 Month",category:"Web"},
{ title:"JavaScript Advanced",description:"JS from zero to pro",instructor:"Premium Faculty",duration:"3 Months",category:"Web"},
{ title:"React.js Mastery",description:"Production React apps",instructor:"Premium Faculty",duration:"3 Months",category:"Web"},
{ title:"Next.js Full Stack",description:"Server side React apps",instructor:"Premium Faculty",duration:"3 Months",category:"Web"},
{ title:"Node.js Backend Engineering",description:"Scalable APIs",instructor:"Premium Faculty",duration:"3 Months",category:"Web"},
{ title:"MongoDB Engineering",description:"Database architecture",instructor:"Premium Faculty",duration:"2 Months",category:"Web"},
{ title:"MERN Full Stack Bootcamp",description:"End-to-end app dev",instructor:"Premium Faculty",duration:"6 Months",category:"Web"},
{ title:"REST API Security",description:"Auth & protection",instructor:"Premium Faculty",duration:"2 Months",category:"Web"},
{ title:"Tailwind UI Engineering",description:"Modern UI design",instructor:"Premium Faculty",duration:"1 Month",category:"Web"},

/* App Development */
{ title:"Android Kotlin Development",description:"Android apps pro",instructor:"Premium Faculty",duration:"4 Months",category:"App"},
{ title:"Flutter Cross Platform",description:"Android + iOS apps",instructor:"Premium Faculty",duration:"4 Months",category:"App"},
{ title:"React Native Apps",description:"Mobile with JS",instructor:"Premium Faculty",duration:"3 Months",category:"App"},
{ title:"Swift iOS Engineering",description:"Apple app dev",instructor:"Premium Faculty",duration:"4 Months",category:"App"},
{ title:"Mobile UI/UX Design",description:"Design mobile apps",instructor:"Premium Faculty",duration:"2 Months",category:"App"},

/* AI & Data Science */
{ title:"Machine Learning Mastery",description:"ML end-to-end",instructor:"Premium Faculty",duration:"6 Months",category:"AI"},
{ title:"Deep Learning Pro",description:"Neural networks",instructor:"Premium Faculty",duration:"5 Months",category:"AI"},
{ title:"Data Science with Python",description:"Analytics training",instructor:"Premium Faculty",duration:"5 Months",category:"AI"},
{ title:"Computer Vision",description:"Image AI systems",instructor:"Premium Faculty",duration:"4 Months",category:"AI"},
{ title:"Natural Language Processing",description:"Chatbot AI",instructor:"Premium Faculty",duration:"4 Months",category:"AI"},
{ title:"Generative AI",description:"AI model creation",instructor:"Premium Faculty",duration:"3 Months",category:"AI"},
{ title:"Prompt Engineering",description:"AI control mastery",instructor:"Premium Faculty",duration:"1 Month",category:"AI"},

/* Cloud */
{ title:"AWS Cloud Engineering",description:"Deploy scalable systems",instructor:"Premium Faculty",duration:"4 Months",category:"Cloud"},
{ title:"Google Cloud Platform",description:"GCP professional",instructor:"Premium Faculty",duration:"3 Months",category:"Cloud"},
{ title:"Azure DevOps",description:"Microsoft cloud",instructor:"Premium Faculty",duration:"3 Months",category:"Cloud"},
{ title:"Docker & Kubernetes",description:"Container systems",instructor:"Premium Faculty",duration:"3 Months",category:"Cloud"},
{ title:"Linux Server Admin",description:"Server mastery",instructor:"Premium Faculty",duration:"2 Months",category:"Cloud"},
{ title:"Cloud Security",description:"Secure cloud infra",instructor:"Premium Faculty",duration:"2 Months",category:"Cloud"},

/* Cyber Security */
{ title:"Ethical Hacking",description:"Offensive security",instructor:"Premium Faculty",duration:"4 Months",category:"Security"},
{ title:"Penetration Testing",description:"Real attack lab",instructor:"Premium Faculty",duration:"3 Months",category:"Security"},
{ title:"Network Security",description:"Protect networks",instructor:"Premium Faculty",duration:"2 Months",category:"Security"},
{ title:"Kali Linux Lab",description:"Hacking toolkit",instructor:"Premium Faculty",duration:"2 Months",category:"Security"},
{ title:"Bug Bounty Training",description:"Earn from hacking",instructor:"Premium Faculty",duration:"2 Months",category:"Security"},

/* Core CS */
{ title:"Operating Systems",description:"OS deep theory",instructor:"Premium Faculty",duration:"3 Months",category:"Core"},
{ title:"Computer Networks",description:"Internet architecture",instructor:"Premium Faculty",duration:"3 Months",category:"Core"},
{ title:"Database Systems",description:"DBMS advanced",instructor:"Premium Faculty",duration:"3 Months",category:"Core"},
{ title:"Software Engineering",description:"Industry practices",instructor:"Premium Faculty",duration:"2 Months",category:"Core"},
{ title:"Algorithms Advanced",description:"High level algorithms",instructor:"Premium Faculty",duration:"4 Months",category:"Core"},

/* Game Dev */
{ title:"Unity Game Development",description:"3D game engine",instructor:"Premium Faculty",duration:"4 Months",category:"Game"},
{ title:"Unreal Engine Pro",description:"AAA games",instructor:"Premium Faculty",duration:"4 Months",category:"Game"},
{ title:"AR/VR Development",description:"Virtual reality",instructor:"Premium Faculty",duration:"3 Months",category:"Game"},

/* Data Business */
{ title:"Excel Professional",description:"Advanced Excel",instructor:"Premium Faculty",duration:"1 Month",category:"Business"},
{ title:"Power BI Analytics",description:"Business dashboards",instructor:"Premium Faculty",duration:"2 Months",category:"Business"},
{ title:"SQL Mastery",description:"Database queries",instructor:"Premium Faculty",duration:"2 Months",category:"Business"},

/* Design */
{ title:"UI/UX Masterclass",description:"Design thinking",instructor:"Premium Faculty",duration:"3 Months",category:"Design"},
{ title:"Figma Professional",description:"Interface design",instructor:"Premium Faculty",duration:"2 Months",category:"Design"},
{ title:"Graphic Design",description:"Creative tools",instructor:"Premium Faculty",duration:"2 Months",category:"Design"},

/* Future Tech */
{ title:"Blockchain Development",description:"Web3 systems",instructor:"Premium Faculty",duration:"4 Months",category:"Future"},
{ title:"Web3 Engineering",description:"Decentralized apps",instructor:"Premium Faculty",duration:"3 Months",category:"Future"},
{ title:"Robotics Programming",description:"Robot control",instructor:"Premium Faculty",duration:"4 Months",category:"Future"},
{ title:"IoT Engineering",description:"Smart devices",instructor:"Premium Faculty",duration:"3 Months",category:"Future"},
{ title:"Quantum Computing Basics",description:"Future computing",instructor:"Premium Faculty",duration:"2 Months",category:"Future"}

];

await Course.deleteMany();
await Course.insertMany(courses);

console.log("✅ Courses seeded successfully!");
process.exit();