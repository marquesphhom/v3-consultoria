const QuemSomos = () => {
  const socios = [
    {
      nome: 'Bárbara Teixeira',
      papel: 'Estratégia',
      descricao: 'Especialista em planejamento estratégico e pesquisa de mercado, focada em identificar oportunidades e desenhar o caminho para o crescimento escalável.',
      iniciais: 'BT',
    },
    {
      nome: 'Pedro Marques',
      papel: 'TI e Finanças',
      descricao: 'Unindo tecnologia e inteligência financeira, lidera a estruturação de viabilidade econômica e implantação de soluções analíticas (BI).',
      iniciais: 'PM',
    },
    {
      nome: 'Rayane Batista',
      papel: 'Processos',
      descricao: 'Expert em mapeamento e otimização de rotinas operacionais, garantindo que a implantação de sistemas como ERPs traga eficiência real para a operação.',
      iniciais: 'RB',
    }
  ];

  return (
    <div className="bg-v3-light min-h-screen pb-20">
      <div className="bg-v3-navy text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold mb-4">Quem Somos</h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Conheça a equipe dedicada a transformar os resultados da sua empresa.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8">
        <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-8 md:p-12 mb-16">
          <h2 className="text-2xl font-bold text-v3-navy mb-6">Nossa Essência</h2>
          <p className="text-gray-700 leading-relaxed mb-4 text-lg">
            A <strong>V3 Consultoria</strong> nasceu da união de três profissionais apaixonados por resolver problemas complexos. Acreditamos que o sucesso de um negócio se apoia em três pilares fundamentais: uma <strong>Estratégia</strong> clara, <strong>Processos</strong> eficientes e uma base sólida de <strong>Tecnologia e Finanças</strong>.
          </p>
          <p className="text-gray-700 leading-relaxed text-lg">
            Nosso objetivo é entregar soluções integradas que não apenas apontem o caminho, mas que caminhem junto com nossos clientes na implementação das melhorias.
          </p>
        </div>

        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-v3-navy mb-4">Nossos Sócios</h2>
          <div className="w-16 h-1 bg-v3-orange mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {socios.map((socio, index) => (
            <div key={index} className="bg-white rounded-lg overflow-hidden shadow-sm border border-gray-100 hover:shadow-md transition-shadow flex flex-col items-center p-8 text-center">
              <div className="w-24 h-24 bg-gray-100 rounded-full mb-6 flex items-center justify-center text-3xl font-bold text-v3-navy border-2 border-v3-orange">
                {socio.iniciais}
              </div>
              <h3 className="text-2xl font-bold text-v3-navy mb-1">{socio.nome}</h3>
              <p className="text-v3-orange font-semibold mb-4 uppercase text-sm tracking-wider">{socio.papel}</p>
              <p className="text-gray-600">
                {socio.descricao}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default QuemSomos;
