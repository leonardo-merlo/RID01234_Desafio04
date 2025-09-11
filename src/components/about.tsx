import foto from '../assets/foto.jpg';

export default function About() {
  return (
    <div className="w-full px-4 sm:px-6 lg:px-8 py-8">
      
      <div>
        
        <h2 className="text-[#cde8ff] dark:text-black text-center md:text-left">
          Leonardo Merlo
        </h2>

        <div className="flex flex-col md:flex-row items-center gap-6 md:gap-8 lg:gap-12">
          <div className="flex-shrink-0 pl-0 md:pl-10">
            <img 
              className="w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 lg:w-36 lg:h-36 object-cover rounded-full shadow-md" 
              src={foto} 
              alt="Foto de Leonardo Merlo" 
            />
          </div>
          <div className="flex-1 max-w-none md:max-w-2xl">
            <p className="dark:text-black text-sm sm:text-base leading-relaxed text-center md:text-left">
              After 8 years leading HR teams in disruptive tech companies, I chose to pivot and immerse myself in the world of software development. My passion for technology and innovation fueled an intensive journey through both frontend and backend ecosystems, gaining hands-on experience via practical projects and fullstack training. I’m eager to join a team where I can leverage my fullstack development skills to create meaningful, user-centric digital experiences.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}