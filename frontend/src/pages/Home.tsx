import { ArrowRight, BarChart2, Shield, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-v3-navy text-white py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
            Transformando desafios em <span className="text-v3-orange">oportunidades</span> de crescimento
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-10 max-w-3xl mx-auto">
            Soluções estratégicas em TI, Finanças, Processos e Inteligência de Mercado para impulsionar o seu negócio.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link 
              to="/servicos" 
              className="bg-v3-orange hover:bg-orange-600 text-white px-8 py-4 rounded-md font-semibold text-lg transition-colors flex items-center justify-center gap-2"
            >
              Nossos Serviços <ArrowRight size={20} />
            </Link>
            <Link 
              to="/contato" 
              className="bg-transparent border-2 border-white hover:bg-white hover:text-v3-navy text-white px-8 py-4 rounded-md font-semibold text-lg transition-colors"
            >
              Fale com um Especialista
            </Link>
          </div>
        </div>
      </section>

      {/* Differentials Section */}
      <section className="py-20 bg-v3-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-v3-navy mb-4">Por que escolher a V3 Consultoria?</h2>
            <div className="w-24 h-1 bg-v3-orange mx-auto"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100 text-center hover:shadow-md transition-shadow">
              <div className="w-16 h-16 bg-blue-50 text-v3-navy rounded-full flex items-center justify-center mx-auto mb-6">
                <BarChart2 size={32} />
              </div>
              <h3 className="text-xl font-bold text-v3-navy mb-3">Visão Estratégica</h3>
              <p className="text-gray-600">
                Análise profunda do seu mercado para decisões embasadas e crescimento sustentável.
              </p>
            </div>
            
            <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100 text-center hover:shadow-md transition-shadow">
              <div className="w-16 h-16 bg-orange-50 text-v3-orange rounded-full flex items-center justify-center mx-auto mb-6">
                <Zap size={32} />
              </div>
              <h3 className="text-xl font-bold text-v3-navy mb-3">Eficiência Operacional</h3>
              <p className="text-gray-600">
                Otimização de processos e implantação de tecnologia para fazer mais com menos.
              </p>
            </div>
            
            <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100 text-center hover:shadow-md transition-shadow">
              <div className="w-16 h-16 bg-blue-50 text-v3-navy rounded-full flex items-center justify-center mx-auto mb-6">
                <Shield size={32} />
              </div>
              <h3 className="text-xl font-bold text-v3-navy mb-3">Segurança Financeira</h3>
              <p className="text-gray-600">
                Precificação inteligente e viabilidade econômica para proteger suas margens.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-v3-orange py-16 text-white text-center">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-6">Pronto para elevar o nível da sua empresa?</h2>
          <p className="text-lg mb-8 opacity-90">Agende uma reunião de diagnóstico gratuita e descubra como podemos ajudar.</p>
          <Link 
            to="/contato" 
            className="inline-block bg-v3-navy hover:bg-gray-900 text-white px-8 py-4 rounded-md font-bold text-lg transition-colors"
          >
            Agendar Diagnóstico
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
