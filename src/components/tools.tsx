export default function Tools() {
  const skills = [
    "React.js / Next.js",
    "JavaScript / TypeScript",
    "CSS / Tailwind CSS",
    "Node.js / Express.js",
    "NestJS",
    "MySQL / PostgreSQL / MongoDB",
    "Prisma / TypeORM",
    "JWT / Auth",
    "Insomnia / Postman / Thunder Client",
    "Git / GitHub",
    "ESLint / Prettier",
    "N8N",
  ];

  return (
    <div id="tools" className="w-full px-8 py-8">
      <h2 className="text-[#cde8ff] dark:text-black text-center md:text-left">
        Skills & Tools
      </h2>
      <div className="flex flex-wrap gap-2 justify-center md:justify-start">
        {skills.map((skill) => (
          <span
            key={skill}
            className="text-white px-3 py-1 rounded-full text-sm md:text-base"
            style={{ backgroundColor: "#667eea" }}
          >
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
}
