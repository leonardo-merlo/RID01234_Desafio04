import { Linkedin, Github, Sun, Moon } from 'lucide-react';

interface NavbarProps {
  darkMode: boolean;          
  toggleTheme: () => void;  
}

export default function Navbar({ darkMode, toggleTheme }: NavbarProps) {
  return (
    <nav className="w-full px-4 sm:px-8 md:px-16 lg:px-24 py-4 flex justify-between items-center
                    bg-[#0F1624] dark:bg-white text-white dark:text-black"> 

      <div className="text-lg font-semibold tracking-wide pr-16">
        <button onClick={toggleTheme} className='w-8 h-8'>
          {darkMode ? <Moon className="text-gray-800" /> : <Sun className="text-yellow-400" />} 
        </button>
      </div>

      <ul className="flex space-x-2 sm:space-x-4 md:space-x-6 lg:space-x-12 sm:text-xs md:text-sm lg:text-base">
        <li className="font-semibold hover:text-gray-300 dark:hover:text-gray-700 cursor-pointer text-xs sm:text-base"><a href="#projects">Projetos</a></li>
        <li className="font-semibold hover:text-gray-300 dark:hover:text-gray-700 cursor-pointer text-xs sm:text-base"><a href="#tools">Ferramentas</a></li>
        <li className="font-semibold hover:text-gray-300 dark:hover:text-gray-700 cursor-pointer text-xs sm:text-base"><a href="#skills">Contato</a></li>
      </ul>

      <div className="flex space-x-3 sm:space-x-5 md:space-x-8">
        <a href='https://www.linkedin.com/in/leonardo-merlo-4258a410a/' target='_blank'>
          <Linkedin className="w-4 h-4 sm:w-6 sm:h-6 md:w-6 md:h-6 hover:text-gray-300 dark:hover:text-gray-700 cursor-pointer" />
        </a>
        <a href='https://github.com/leonardo-merlo?tab=repositories' target='_blank'>
          <Github className="w-4 h-4 sm:w-6 sm:h-6 md:w-6 md:h-6 hover:text-gray-300 dark:hover:text-gray-700 cursor-pointer" />
        </a>
      </div>
    </nav>
  );
}
