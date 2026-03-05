import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LogOut, Mail, Phone, Calendar, RefreshCw } from 'lucide-react';

interface Contato {
  id: number;
  nome: string;
  email: string;
  telefone: string | null;
  mensagem: string;
  createdAt: string;
}

const AdminDashboard = () => {
  const [contatos, setContatos] = useState<Contato[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const fetchContatos = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      const apiUrl = import.meta.env.VITE_API_URL || '';
      
      const response = await fetch(`${apiUrl}/api/admin/contatos`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.status === 401 || response.status === 403) {
        localStorage.removeItem('token');
        navigate('/admin/login');
        return;
      }

      const data = await response.json();
      if (response.ok) {
        setContatos(data);
      } else {
        setError('Erro ao carregar contatos.');
      }
    } catch (err) {
      setError('Falha de conexão com o servidor.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchContatos();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/admin/login');
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(date);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header do Admin */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-v3-navy rounded text-white flex items-center justify-center font-bold text-xs">
              V3
            </div>
            <h1 className="text-xl font-bold text-gray-800">Painel Administrativo</h1>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 text-gray-500 hover:text-red-600 transition-colors text-sm font-medium"
          >
            <LogOut size={18} />
            Sair
          </button>
        </div>
      </header>

      {/* Conteúdo Principal */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-800">Leads & Contatos Recebidos</h2>
          <button 
            onClick={fetchContatos}
            className="flex items-center gap-2 bg-white border border-gray-300 text-gray-700 px-3 py-1.5 rounded hover:bg-gray-50 text-sm font-medium transition-colors shadow-sm"
          >
            <RefreshCw size={16} className={loading ? "animate-spin" : ""} />
            Atualizar
          </button>
        </div>

        {error && (
          <div className="bg-red-50 text-red-700 p-4 rounded-md mb-6 border border-red-200">
            {error}
          </div>
        )}

        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-v3-orange"></div>
          </div>
        ) : contatos.length === 0 ? (
          <div className="bg-white p-10 rounded-lg shadow-sm border border-gray-200 text-center">
            <Mail className="mx-auto h-12 w-12 text-gray-300 mb-3" />
            <p className="text-gray-500 text-lg">Nenhuma mensagem recebida ainda.</p>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {contatos.map((contato) => (
              <div key={contato.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 flex flex-col hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="font-bold text-lg text-gray-900 line-clamp-1" title={contato.nome}>
                    {contato.nome}
                  </h3>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-50 text-blue-800 border border-blue-100">
                    Novo
                  </span>
                </div>
                
                <div className="space-y-2 mb-4 flex-1">
                  <div className="flex items-center text-sm text-gray-600">
                    <Mail size={14} className="mr-2 text-gray-400 shrink-0" />
                    <a href={`mailto:${contato.email}`} className="hover:text-v3-orange truncate">{contato.email}</a>
                  </div>
                  {contato.telefone && (
                    <div className="flex items-center text-sm text-gray-600">
                      <Phone size={14} className="mr-2 text-gray-400 shrink-0" />
                      <a href={`https://wa.me/55${contato.telefone.replace(/\D/g,'')}`} target="_blank" rel="noreferrer" className="hover:text-v3-orange">{contato.telefone}</a>
                    </div>
                  )}
                  <div className="flex items-center text-xs text-gray-400">
                    <Calendar size={14} className="mr-2 shrink-0" />
                    {formatDate(contato.createdAt)}
                  </div>
                </div>

                <div className="mt-auto bg-gray-50 p-3 rounded border border-gray-100">
                  <p className="text-sm text-gray-700 whitespace-pre-wrap text-sm line-clamp-4" title={contato.mensagem}>
                    "{contato.mensagem}"
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default AdminDashboard;
