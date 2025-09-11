import { Github } from "lucide-react";
import Projeto1 from "../assets/projeto1.jpg";
import Projeto2 from "../assets/projeto2.png";
import Projeto3 from "../assets/projeto3.png";
import Projeto5 from "../assets/projeto5.png";
import Projeto6 from "../assets/projeto6.png";  
import Projeto7 from "../assets/projeto7.png";

export default function Projects() {
    return (
        <div id='projects' className="w-full px-8 py-8">
            <h2 className="text-[#cde8ff] dark:text-black text-center md:text-left">Relevant Projects</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-12 justify-items-center max-w-4xl mx-auto">
                <div className="project-card flex flex-col gap-3 h-full justify-between bg-[#0F1624]
                    dark:bg-white shadow-[0_0_6px_1px_rgba(255,255,255,0.85)]
                    dark:shadow-[0_0_6px_1px_rgba(0,0,0,0.85)]">
                    <img className="w-full h-28 sm:h-32 md:h-36 lg:h-40 rounded-lg border border-gray-200 dark:border-black object-cover" src= { Projeto3 } alt="Projeto 3" />
                    <h3 className=" text-center text-white dark:text-black font-bold"> Task Manager </h3>
                    <p> Task manager with drag-and-drop reordering, glassmorphism design, responsive layout, and local storage persistence. </p>
                    <p> Tools: <br/> HTML5, CSS3, JavaScript, LocalStorage API </p>
                    <div className="flex items-center gap-6 py-2 justify-center md:justify-start">
                        <button
                        onClick={() => window.open("https://task-manager-leonardomerlo.netlify.app/", "_blank")}
                        className="bg-gradient-to-r from-[#13ADC7] via-[#6978D1] to-[#945DD6] 
                        text-white font-bold text-xs sm:text-sm md:text-base rounded-2xl px-8 py-2 
                        hover:shadow-lg transition-shadow"> Open Project </button>
                        <a
                        href="https://github.com/leonardo-merlo/Task-Manager"
                        target="_blank"
                        rel="noopener noreferrer"
                        >
                            <Github className="w-6 h-6 hover:text-gray-300 cursor-pointer"/>
                        </a>
                    </div>
                </div>
                <div className="project-card flex flex-col gap-3 h-full justify-between bg-[#0F1624]
                    dark:bg-white shadow-[0_0_6px_1px_rgba(255,255,255,0.85)]
                    dark:shadow-[0_0_6px_1px_rgba(0,0,0,0.85)]">
                    <img className="w-full h-28 sm:h-32 md:h-36 lg:h-40 rounded-lg border border-gray-200 dark:border-black object-cover" src= { Projeto2 } alt="Projeto 2" />
                    <h3 className=" text-center text-white dark:text-black font-bold"> Full E-commerce </h3>
                    <p> Full-featured e-commerce with authentication, shopping cart, checkout with Stripe, order management, and responsive modern UI. </p>
                    <p> Tools: <br/> Next.js, TypeScript, Tailwind CSS, PostgreSQL, Drizzle, Better Auth, Stripe, Google OAuth </p>
                    <div className="flex items-center gap-6 py-2 justify-center md:justify-start">
                        <button
                        onClick={() => window.open("https://dev-wear-ecommerce.netlify.app/", "_blank")}
                        className="bg-gradient-to-r from-[#13ADC7] via-[#6978D1] to-[#945DD6] 
                        text-white font-bold text-xs sm:text-sm md:text-base rounded-2xl px-8 py-2 
                        hover:shadow-lg transition-shadow"> Open Project </button>
                        <a
                        href="https://github.com/leonardo-merlo/Dev-Wear-E-commerce"
                        target="_blank"
                        rel="noopener noreferrer"
                        >
                            <Github className="w-6 h-6 hover:text-gray-300 cursor-pointer"/>
                        </a>
                    </div>
                </div>
                <div className="project-card flex flex-col gap-3 h-full justify-between bg-[#0F1624]
                    dark:bg-white shadow-[0_0_6px_1px_rgba(255,255,255,0.85)]
                    dark:shadow-[0_0_6px_1px_rgba(0,0,0,0.85)]">
                    <img className="w-full h-28 sm:h-32 md:h-36 lg:h-40 rounded-lg border border-gray-200 dark:border-black object-cover" src= { Projeto1 } alt="Projeto 1" />
                    <h3 className=" text-center text-white dark:text-black font-bold"> Personal AI Chef </h3>
                    <p> AI-powered recipe generator that creates personalized recipes, with responsive UI and real-time automation. </p>
                    <p> Tools: <br/> React, TypeScript, N8N, Spoonacular API </p>
                    <div className="flex items-center gap-6 py-2 justify-center md:justify-start">
                        <button
                        onClick={() => window.open("https://ai-personal-chef.netlify.app/", "_blank")}
                        className="bg-gradient-to-r from-[#13ADC7] via-[#6978D1] to-[#945DD6] 
                        text-white font-bold text-xs sm:text-sm md:text-base rounded-2xl px-8 py-2 
                        hover:shadow-lg transition-shadow"> Open Project </button>
                        <a
                        href="https://github.com/leonardo-merlo/AI-Personal-Chef"
                        target="_blank"
                        rel="noopener noreferrer"
                        >
                            <Github className="w-6 h-6 hover:text-gray-300 cursor-pointer"/>
                        </a>
                    </div>
                </div>
                <div className="project-card flex flex-col gap-3 h-full justify-between bg-[#0F1624]
                    dark:bg-white shadow-[0_0_6px_1px_rgba(255,255,255,0.85)]
                    dark:shadow-[0_0_6px_1px_rgba(0,0,0,0.85)]">
                    <img className="w-full h-28 sm:h-32 md:h-36 lg:h-40 rounded-lg border border-gray-200 dark:border-black object-cover" src= { Projeto5 } alt="Projeto 5" />
                    <h3 className=" text-center text-white dark:text-black font-bold"> Digital Library </h3>
                    <p > RESTful API for managing books with CRUD operations, validation, and unique ID generation, integrated with a frontend for testing. </p>
                    <p> Tools: <br/> Node.js, Typescript, Express, UUID, CORS, Zod. </p>
                    <div className="flex items-center gap-6 py-2 justify-center md:justify-start">
                        <button
                        onClick={() => window.open("https://digital-library-leonardomerlo.netlify.app/", "_blank")}
                        className="bg-gradient-to-r from-[#13ADC7] via-[#6978D1] to-[#945DD6] 
                        text-white font-bold text-xs sm:text-sm md:text-base rounded-2xl px-8 py-2 
                        hover:shadow-lg transition-shadow"> Open Project </button>
                        <a
                        href="https://github.com/leonardo-merlo/Digital-Library"
                        target="_blank"
                        rel="noopener noreferrer"
                        >
                            <Github className="w-6 h-6 hover:text-gray-300 cursor-pointer"/>
                        </a>
                    </div>
                </div>
                <div className="project-card flex flex-col gap-3 h-full justify-between bg-[#0F1624]
                    dark:bg-white shadow-[0_0_6px_1px_rgba(255,255,255,0.85)]
                    dark:shadow-[0_0_6px_1px_rgba(0,0,0,0.85)]">
                    <img className="w-full h-28 sm:h-32 md:h-36 lg:h-40 rounded-lg border border-gray-200 dark:border-black object-cover" src= { Projeto6 } alt="Projeto 6" />
                    <h3 className=" text-center text-white dark:text-black font-bold"> E-commerce Backend </h3>
                    <p> Robust RESTful API for e-commerce with customers, products, stock, orders, and sales management, including validation and relational database design. </p>
                    <p> Tools: <br/> Node.js, Express, TypeScript, Prisma, PostgreSQL, Zod </p>
                    <div className="flex items-center gap-6 py-2 justify-center md:justify-start">
                        <button
                        onClick={() => window.open("https://apis-ecommerce.netlify.app/clientes", "_blank")}
                        className="bg-gradient-to-r from-[#13ADC7] via-[#6978D1] to-[#945DD6] 
                        text-white font-bold text-xs sm:text-sm md:text-base rounded-2xl px-8 py-2 
                        hover:shadow-lg transition-shadow"> Open Project </button>
                        <a
                        href="https://github.com/leonardo-merlo/APIs-Ecommerce-Backend"
                        target="_blank"
                        rel="noopener noreferrer"
                        >
                            <Github className="w-6 h-6 hover:text-gray-300 cursor-pointer"/>
                        </a>
                    </div>
                </div>
                <div className="project-card flex flex-col gap-3 h-full justify-between bg-[#0F1624]
                    dark:bg-white shadow-[0_0_6px_1px_rgba(255,255,255,0.85)]
                    dark:shadow-[0_0_6px_1px_rgba(0,0,0,0.85)]">
                    <img className="w-full h-28 sm:h-32 md:h-36 lg:h-40 rounded-lg border border-gray-200 dark:border-black object-cover" src= { Projeto7 } alt="Projeto 7" />
                    <h3 className=" text-center text-white dark:text-black font-bold"> User Management </h3>
                    <p> NestJS-based user management system with JWT authentication, CRUD operations, password encryption, validation, and MySQL integration. </p>
                    <p> Tools: <br/> NestJS, TypeScript, MySQL, TypeORM, JWT, bcrypt </p>
                    <div className="flex items-center gap-6 py-2 justify-center md:justify-start">
                        <button
                        onClick={() => window.open("https://user-management-system-production-829f.up.railway.app/", "_blank")}
                        className="bg-gradient-to-r from-[#13ADC7] via-[#6978D1] to-[#945DD6] 
                        text-white font-bold text-xs sm:text-sm md:text-base rounded-2xl px-8 py-2 
                        hover:shadow-lg transition-shadow"> Open Project </button>
                        <a
                        href="https://github.com/leonardo-merlo/User-Management-System"
                        target="_blank"
                        rel="noopener noreferrer"
                        >
                            <Github className="w-6 h-6 hover:text-gray-300 cursor-pointer"/>
                        </a>
                    </div>
                </div>
            </div>
        </div>
    )
}