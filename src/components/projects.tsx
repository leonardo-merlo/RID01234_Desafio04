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
            <h2 className="text-[#cde8ff] dark:text-black text-center md:text-left">Meus Projetos</h2>
            <div className="grid grid-cols-2 sm:grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-12 justify-items-center max-w-4xl mx-auto">
                <div className="project-card flex flex-col gap-4 h-full justify-between bg-[#0F1624]
                    dark:bg-white shadow-[0_0_6px_1px_rgba(255,255,255,0.85)]
                    dark:shadow-[0_0_6px_1px_rgba(0,0,0,0.85)]">
                    <img className="w-full h-1/4 rounded-lg border border-gray-200 dark:border-black" src= { Projeto3 } alt="Projeto 3" />
                    <h3 className=" text-center text-white dark:text-black"> Board de Tarefas </h3>
                    <p> Gerenciador de tarefas que permite adicionar, marcar como concluídas e remover. As tarefas são salvas no navegador após fechar a página. </p>
                    <p> Ferramentas: <br/> HTML, CSS e JavaScript. </p>
                    <div className="flex items-center gap-6 py-2 justify-center md:justify-start">
                        <button
                        onClick={() => window.open("https://rid218399-desafio03.netlify.app/", "_blank")}
                        className="bg-gradient-to-r from-[#13ADC7] via-[#6978D1] to-[#945DD6] 
                        text-white font-bold text-xs sm:text-sm md:text-base rounded-2xl px-8 py-2 
                        hover:shadow-lg transition-shadow"> Clique aqui </button>
                        <a
                        href="https://github.com/leonardo-merlo/RID218399_Desafio03"
                        target="_blank"
                        rel="noopener noreferrer"
                        >
                            <Github className="w-6 h-6 hover:text-gray-300 cursor-pointer"/>
                        </a>
                    </div>
                </div>
                <div className="project-card flex flex-col gap-4 h-full justify-between bg-[#0F1624]
                    dark:bg-white shadow-[0_0_6px_1px_rgba(255,255,255,0.85)]
                    dark:shadow-[0_0_6px_1px_rgba(0,0,0,0.85)]">
                    <img className="w-full h-1/4 rounded-lg border border-gray-200 dark:border-black" src= { Projeto2 } alt="Projeto 2" />
                    <h3 className=" text-center text-white dark:text-black"> Blog responsivo </h3>
                    <p> Página de notícias de tecnologia com header, conteúdo principal, barra lateral e footer. Foco em boas práticas de layout e responsividade. </p>
                    <p> Ferramentas: <br/> HTML5, CSS3. </p>
                    <div className="flex items-center gap-6 py-2 justify-center md:justify-start">
                        <button
                        onClick={() => window.open("https://rid218399-desafio02.netlify.app/", "_blank")}
                        className="bg-gradient-to-r from-[#13ADC7] via-[#6978D1] to-[#945DD6] 
                        text-white font-bold text-xs sm:text-sm md:text-base rounded-2xl px-8 py-2 
                        hover:shadow-lg transition-shadow"> Clique aqui </button>
                        <a
                        href="https://github.com/leonardo-merlo/RID218399_Desafio02"
                        target="_blank"
                        rel="noopener noreferrer"
                        >
                            <Github className="w-6 h-6 hover:text-gray-300 cursor-pointer"/>
                        </a>
                    </div>
                </div>
                <div className="project-card flex flex-col gap-4 h-full justify-between bg-[#0F1624]
                    dark:bg-white shadow-[0_0_6px_1px_rgba(255,255,255,0.85)]
                    dark:shadow-[0_0_6px_1px_rgba(0,0,0,0.85)]">
                    <img className="w-full h-1/4 rounded-lg border border-gray-200 dark:border-black" src= { Projeto1 } alt="Projeto 1" />
                    <h3 className=" text-center text-white dark:text-black"> Landing Page </h3>
                    <p> Landing Page básica sobre um escritório de arquitetura com informações detalhadas e formulário para contato. </p>
                    <p> Ferramentas: <br/> HTML5, CSS3. </p>
                    <div className="flex items-center gap-6 py-2 justify-center md:justify-start">
                        <button
                        onClick={() => window.open("https://architectoffice.netlify.app/", "_blank")}
                        className="bg-gradient-to-r from-[#13ADC7] via-[#6978D1] to-[#945DD6] 
                        text-white font-bold text-xs sm:text-sm md:text-base rounded-2xl px-8 py-2 
                        hover:shadow-lg transition-shadow"> Clique aqui </button>
                        <a
                        href="https://github.com/leonardo-merlo/RID218399_Desafio01"
                        target="_blank"
                        rel="noopener noreferrer"
                        >
                            <Github className="w-6 h-6 hover:text-gray-300 cursor-pointer"/>
                        </a>
                    </div>
                </div>
                <div className="project-card flex flex-col gap-4 h-full justify-between bg-[#0F1624]
                    dark:bg-white shadow-[0_0_6px_1px_rgba(255,255,255,0.85)]
                    dark:shadow-[0_0_6px_1px_rgba(0,0,0,0.85)]">
                    <img className="w-full h-1/4 rounded-lg border border-gray-200 dark:border-black" src= { Projeto5 } alt="Projeto 5" />
                    <h3 className=" text-center text-white dark:text-black"> API de Livros </h3>
                    <p > API em Node.js para gerenciar livros com CRUD completo (cadastro, edição, listagem e exclusão). Inclui validações e endpoints RESTful simples e diretos. </p>
                    <p> Ferramentas: <br/> Node.js, Typescript, Express, UUID, CORS, Zod. </p>
                    <div className="flex items-center gap-6 py-2 justify-center md:justify-start">
                        <button
                        disabled
                        className="bg-gray-500 text-white font-bold text-xs sm:text-sm md:text-base 
                                        rounded-2xl px-8 py-2 opacity-50 cursor-not-allowed"
                        >
                            Indisponível
                        </button>
                        <a
                        href="https://github.com/leonardo-merlo/RID218399_Desafio05"
                        target="_blank"
                        rel="noopener noreferrer"
                        >
                            <Github className="w-6 h-6 hover:text-gray-300 cursor-pointer"/>
                        </a>
                    </div>
                </div>
                <div className="project-card flex flex-col gap-4 h-full justify-between bg-[#0F1624]
                    dark:bg-white shadow-[0_0_6px_1px_rgba(255,255,255,0.85)]
                    dark:shadow-[0_0_6px_1px_rgba(0,0,0,0.85)]">
                    <img className="w-full h-1/4 rounded-lg border border-gray-200 dark:border-black" src= { Projeto6 } alt="Projeto 6" />
                    <h3 className=" text-center text-white dark:text-black"> API de Ecommerce </h3>
                    <p> API com Node.js e Prisma para gerenciar clientes, produtos, pedidos e estoque. Suporta operações CRUD, integração com banco de dados e testes via Insomnia/Postman. </p>
                    <p> Ferramentas: <br/> Node.js, TypeScript, Express, Prisma, Zod. </p>
                    <div className="flex items-center gap-6 py-2 justify-center md:justify-start">
                        <button
                        disabled
                        className="bg-gray-500 text-white font-bold text-xs sm:text-sm md:text-base 
                                        rounded-2xl px-8 py-2 opacity-50 cursor-not-allowed"
                        >
                            Indisponível
                        </button>
                        <a
                        href="https://github.com/leonardo-merlo/RID218399_Desafio06"
                        target="_blank"
                        rel="noopener noreferrer"
                        >
                            <Github className="w-6 h-6 hover:text-gray-300 cursor-pointer"/>
                        </a>
                    </div>
                </div>
                <div className="project-card flex flex-col gap-4 h-full justify-between bg-[#0F1624]
                    dark:bg-white shadow-[0_0_6px_1px_rgba(255,255,255,0.85)]
                    dark:shadow-[0_0_6px_1px_rgba(0,0,0,0.85)]">
                    <img className="w-full h-1/4 rounded-lg border border-gray-200 dark:border-black" src= { Projeto7 } alt="Projeto 7" />
                    <h3 className=" text-center text-white dark:text-black"> API com NestJS </h3>
                    <p> API RESTful em NestJS com MySQL e JWT para autenticação. Estruturada em módulos, controladores e serviços, com validação de dados usando Zod. </p>
                    <p> Ferramentas: <br/> NestJS, TypeScript, MySQL, Express, TypeORM, JWT, Zod. </p>
                    <div className="flex items-center gap-6 py-2 justify-center md:justify-start">
                        <button
                        disabled
                        className="bg-gray-500 text-white font-bold text-xs sm:text-sm md:text-base 
                                        rounded-2xl px-8 py-2 opacity-50 cursor-not-allowed"
                        >
                            Indisponível
                        </button>
                        <a
                        href="https://github.com/leonardo-merlo/RID218399_Desafio07"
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