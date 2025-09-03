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
              className="w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 lg:w-36 lg:h-36 object-cover rounded-full" 
              src={foto} 
              alt="Foto de Leonardo Merlo" 
            />
          </div>
          <div className="flex-1 max-w-none md:max-w-2xl">
            <p className="dark:text-black text-sm sm:text-base leading-relaxed text-center md:text-left">
              Após 8 anos como líder de RH em empresas de tecnologia, decidi me reinventar e mergulhar no mundo do desenvolvimento. Minha paixão por tecnologias e inovação me levou a aprender as principais ferramentas de Backend e Frontend por meio de estudo e projetos práticos, e estou animado para aplicar meus conhecimentos em soluções digitais impactantes.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}