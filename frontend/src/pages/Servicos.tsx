import { Search, TrendingUp, DollarSign, PieChart, Settings } from 'lucide-react';
import { Link } from 'react-router-dom';

const Servicos = () => {
  const servicos = [
    {
      titulo: 'Pesquisa de Mercado',
      descricao: 'Entenda o seu cenário competitivo. Realizamos análises aprofundadas sobre comportamento do consumidor, tendências de mercado e benchmarking da concorrência.',
      icone: <Search size={40} className="text-v3-navy" />,
      color: 'bg-blue-50'
    },
    {
      titulo: 'Viabilidade Econômica',
      descricao: 'Antes de investir, tenha certeza do retorno. Modelamos cenários financeiros para validar novos projetos, filiais ou lançamentos de produtos.',
      icone: <TrendingUp size={40} className="text-v3-orange" />,
      color: 'bg-orange-50'
    },
    {
      titulo: 'Precificação Estratégica',
      descricao: 'Não deixe dinheiro na mesa. Estruturamos a formação de preços considerando custos, margens desejadas, valor percebido e posicionamento de mercado.',
      icone: <DollarSign size={40} className="text-v3-navy" />,
      color: 'bg-blue-50'
    },
    {
      titulo: 'Business Intelligence (BI)',
      descricao: 'Transforme dados em decisões. Desenvolvemos dashboards personalizados para que você tenha os principais indicadores do seu negócio em tempo real.',
      icone: <PieChart size={40} className="text-v3-orange" />,
      color: 'bg-orange-50'
    },
    {
      titulo: 'Implantação de ERP e Processos',
      descricao: 'Organize a casa para crescer. Mapeamos processos atuais, desenhamos fluxos otimizados e lideramos a adoção de sistemas de gestão (ERP).',
      icone: <Settings size={40} className="text-v3-navy" />,
      color: 'bg-blue-50'
    }
  ];

  return (
    <div className="bg-v3-light min-h-screen pb-20">
      <div className="bg-v3-navy text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold mb-4">Nossos Serviços</h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Soluções completas e customizadas para cada etapa do desenvolvimento da sua empresa.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {servicos.map((servico, index) => (
            <div 
              key={index} 
              className={`bg-white rounded-lg shadow-sm border border-gray-100 p-8 hover:shadow-md transition-all flex flex-col sm:flex-row gap-6 ${index === servicos.length - 1 ? 'md:col-span-2 md:w-1/2 md:mx-auto' : ''}`}
            >
              <div className={`w-20 h-20 rounded-lg flex items-center justify-center shrink-0 ${servico.color}`}>
                {servico.icone}
              </div>
              <div>
                <h3 className="text-2xl font-bold text-v3-navy mb-3">{servico.titulo}</h3>
                <p className="text-gray-600 leading-relaxed">
                  {servico.descricao}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 text-center bg-white p-10 rounded-lg shadow-sm border border-gray-100">
          <h2 className="text-2xl font-bold text-v3-navy mb-4">Não sabe por onde começar?</h2>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            Nossa equipe pode realizar um diagnóstico inicial para identificar as maiores oportunidades de melhoria no seu negócio.
          </p>
          <Link 
            to="/contato" 
            className="inline-block bg-v3-orange hover:bg-orange-600 text-white px-8 py-3 rounded-md font-semibold transition-colors"
          >
            Falar com a Equipe
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Servicos;
