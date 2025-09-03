import { Phone, Mail, Linkedin } from "lucide-react";

export default function Footer() {
  return (
    <nav id='contact' className="w-full px-8 py-4 flex justify-between items-center">
      <div className="text-lg font-semibold tracking-wide text-gray-400">
      </div>

      <ul className="flex justify-center items-center space-x-12 py-8">
        <li className="flex flex-col items-center hover:text-gray-300 cursor-pointer text-base">
          <a href="https://wa.me/5511981424321" target="_blank" className="flex flex-col items-center">
              <Phone className="w-5 h-5 mb-2 group-hover:scale-110 transition-transform" />
              <span className="font-semibold mb-1 text-xs sm:text-base">(11) 98142-4321</span>
          </a>
        </li>
        <li className="flex flex-col items-center hover:text-gray-300 cursor-pointer text-base">
            <a href="mailto:leomamerlo@gmail.com" target="_blank" className="flex flex-col items-center">
              <Mail className="w-5 h-5 mb-2 group-hover:scale-110 transition-transform" />
              <span className="font-semibold mb-1 text-xs sm:text-base">leomamerlo@gmail.com</span>
          </a>
        </li>
        <li className="flex flex-col items-center hover:text-gray-300 cursor-pointer text-base">
            <a href="https://www.linkedin.com/in/leonardo-merlo-4258a410a/" target="_blank" className="flex flex-col items-center">
              <Linkedin className="w-5 h-5 mb-2 group-hover:scale-110 transition-transform" />
              <span className="font-semibold mb-1 text-xs sm:text-base">Linkedin</span>
          </a>
        </li>
      </ul>

      <div className="flex space-x-4">
      </div>
    </nav>
  );
}