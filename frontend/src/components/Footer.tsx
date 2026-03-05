import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Linkedin, Instagram } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-v3-navy text-white pt-12 pb-8 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="bg-white p-2 rounded-md inline-block">
                <img src="/logo.png" alt="V3 Consultoria" className="h-8 w-auto" />
              </div>
            </Link>
            <p className="text-gray-400 text-sm mb-4">
              Transformando desafios em oportunidades de crescimento com estratégias inteligentes e soluções integradas.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-v3-orange transition-colors">
                <Linkedin size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-v3-orange transition-colors">
                <Instagram size={20} />
              </a>
            </div>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4 border-b border-gray-700 pb-2 inline-block">Links Rápidos</h3>
            <ul className="space-y-2">
              <li><Link to="/" className="text-gray-400 hover:text-white transition-colors">Home</Link></li>
              <li><Link to="/quem-somos" className="text-gray-400 hover:text-white transition-colors">Quem Somos</Link></li>
              <li><Link to="/servicos" className="text-gray-400 hover:text-white transition-colors">Serviços</Link></li>
              <li><Link to="/contato" className="text-gray-400 hover:text-white transition-colors">Contato</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4 border-b border-gray-700 pb-2 inline-block">Serviços</h3>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>Pesquisa de Mercado</li>
              <li>Viabilidade Econômica</li>
              <li>Precificação Estratégica</li>
              <li>Business Intelligence (BI)</li>
              <li>Implantação de ERP e Processos</li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4 border-b border-gray-700 pb-2 inline-block">Contato</h3>
            <ul className="space-y-3 text-sm text-gray-400">
              <li className="flex items-center gap-3">
                <Mail size={16} className="text-v3-orange" />
                <a href="mailto:barbaratggb@gmail.com" className="hover:text-white transition-colors">barbaratggb@gmail.com</a>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={16} className="text-v3-orange" />
                <span>+55 (00) 00000-0000</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={16} className="text-v3-orange shrink-0 mt-1" />
                <span>Atendimento Nacional<br/>(Remoto)</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 pt-8 text-center text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} V3 Consultoria. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
