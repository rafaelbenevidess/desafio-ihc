import React, { useState, useEffect, useRef } from 'react';
import { 
  MessageSquare, 
  Search, 
  Send, 
  CheckCircle, 
  Clock, 
  FileText, 
  Filter,
  Paperclip,
  MoreVertical,
  ChevronLeft,
  Plus,
  User,
  SendHorizontal,
  X
} from 'lucide-react';

const TiraDuvidasIHC = () => {
  // --- ESTADOS ---
  const [view, setView] = useState('list'); // 'list', 'chat', 'new'
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTicketId, setSelectedTicketId] = useState(null);
  const [newMessage, setNewMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  
  const [tickets, setTickets] = useState([
    { 
      id: 1, 
      subject: 'Dúvida sobre a Atividade 1', 
      tutor: 'Prof. Ricardo', 
      status: 'Respondido', 
      date: 'Hoje', 
      unread: false,
      messages: [
        { id: 1, sender: 'student', text: 'Boa tarde, professor. Gostaria de saber se a avaliação IHC deve conter protótipo funcional ou apenas imagens?', time: '14:20' },
        { id: 2, sender: 'tutor', text: 'Olá! O ideal é que contenha imagens detalhadas, mas protótipos funcionais agregam muito na nota de viabilidade técnica.', time: '14:35' }
      ]
    },
    { 
      id: 2, 
      subject: 'Dificuldade com o Material de IHC', 
      tutor: 'Tutora Maria', 
      status: 'Pendente', 
      date: 'Ontem', 
      unread: true,
      messages: [
        { id: 1, sender: 'student', text: 'Não consigo acessar o PDF da aula 3.', time: '09:15' }
      ]
    },
    { 
      id: 3, 
      subject: 'Link do Vídeo do Pitch', 
      tutor: 'Prof. Ricardo', 
      status: 'Resolvido', 
      date: '2 dias atrás', 
      unread: false,
      messages: [
        { id: 1, sender: 'student', text: 'Segue o link do vídeo: youtube.com/watch?v=...', time: '10:00' },
        { id: 2, sender: 'tutor', text: 'Ok, recebido com sucesso!', time: '11:20' }
      ]
    },
  ]);

  const [newTicketForm, setNewTicketForm] = useState({ subject: '', tutor: 'Prof. Ricardo', message: '' });

  const chatEndRef = useRef(null);

  // --- LÓGICA ---
  
  const selectedTicket = tickets.find(t => t.id === selectedTicketId);

  // Scroll automático para o fim do chat
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [selectedTicket?.messages, isTyping]);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    const updatedTickets = tickets.map(t => {
      if (t.id === selectedTicketId) {
        const newMsg = {
          id: t.messages.length + 1,
          sender: 'student',
          text: newMessage,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        return {
          ...t,
          messages: [...t.messages, newMsg],
          status: 'Respondido' // Simula que o aluno interagiu
        };
      }
      return t;
    });

    setTickets(updatedTickets);
    setNewMessage('');

    // Simulação de resposta do tutor
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      simulateTutorResponse(selectedTicketId);
    }, 3000);
  };

  const simulateTutorResponse = (ticketId) => {
    setTickets(prev => prev.map(t => {
      if (t.id === ticketId) {
        return {
          ...t,
          messages: [...t.messages, {
            id: t.messages.length + 1,
            sender: 'tutor',
            text: 'Entendido! Vou analisar sua mensagem e te retorno em breve com mais detalhes.',
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
          }]
        };
      }
      return t;
    }));
  };

  const handleCreateTicket = (e) => {
    e.preventDefault();
    const newId = tickets.length + 1;
    const ticket = {
      id: newId,
      subject: newTicketForm.subject,
      tutor: newTicketForm.tutor,
      status: 'Pendente',
      date: 'Agora',
      unread: false,
      messages: [{
        id: 1,
        sender: 'student',
        text: newTicketForm.message,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }]
    };
    setTickets([ticket, ...tickets]);
    setNewTicketForm({ subject: '', tutor: 'Prof. Ricardo', message: '' });
    setView('list');
  };

  const filteredTickets = tickets.filter(t => 
    t.subject.toLowerCase().includes(searchTerm.toLowerCase()) || 
    t.tutor.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusColor = (status) => {
    switch(status) {
      case 'Respondido': return 'text-blue-600 bg-blue-50';
      case 'Pendente': return 'text-amber-600 bg-amber-50';
      case 'Resolvido': return 'text-green-600 bg-green-50';
      default: return 'text-slate-600 bg-slate-50';
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans flex flex-col md:flex-row h-screen overflow-hidden">
      
      {/* Sidebar - Desktop Only */}
      <aside className="hidden md:flex w-64 bg-slate-900 text-slate-300 p-6 flex-col border-r border-slate-800">
        <div className="font-black text-white text-xl mb-10 flex items-center gap-2">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">S</div>
          UniSENAI
        </div>
        <nav className="flex-1 space-y-2">
          <button className="w-full p-3 rounded-xl bg-slate-800 text-white flex items-center gap-3 transition-all">
            <MessageSquare size={18} /> Tira-Dúvidas
          </button>
          <button className="w-full p-3 rounded-xl hover:bg-slate-800 flex items-center gap-3 transition-colors cursor-pointer text-left">
            <FileText size={18} /> Materiais
          </button>
          <button className="w-full p-3 rounded-xl hover:bg-slate-800 flex items-center gap-3 transition-colors cursor-pointer text-left">
            <CheckCircle size={18} /> Notas
          </button>
        </nav>
        <div className="mt-auto p-4 bg-slate-800/50 rounded-2xl flex items-center gap-3 border border-slate-700/50">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center font-bold text-white shadow-lg">JA</div>
          <div className="text-xs">
            <p className="text-white font-bold">João Aluno</p>
            <p className="opacity-50">ADS 2025/11</p>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col bg-white overflow-hidden relative">
        
        {/* VIEW: LISTA DE TICKETS */}
        {view === 'list' && (
          <div className="flex-1 flex flex-col h-full animate-in fade-in slide-in-from-bottom-2 duration-300">
            <header className="p-6 border-b flex justify-between items-center bg-white/80 backdrop-blur-md sticky top-0 z-10">
              <div>
                <h1 className="text-2xl font-black text-slate-900 tracking-tight">Tira-Dúvidas</h1>
                <p className="text-slate-500 text-sm">Interação direta com seus tutores</p>
              </div>
              <button 
                onClick={() => setView('new')}
                className="bg-blue-600 text-white px-5 py-2.5 rounded-xl font-bold shadow-lg shadow-blue-200 hover:bg-blue-700 hover:-translate-y-0.5 transition-all active:scale-95 flex items-center gap-2"
              >
                <Plus size={20} /> <span className="hidden sm:inline">Nova Dúvida</span>
              </button>
            </header>

            <div className="p-4 sm:p-6 bg-slate-50/50 border-b flex flex-col sm:flex-row gap-4">
              <div className="flex-1 relative group">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500 transition-colors" size={18} />
                <input 
                  type="text" 
                  placeholder="Pesquisar por assunto ou tutor..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 rounded-xl border-2 border-slate-200 focus:border-blue-500 focus:outline-none transition-all bg-white"
                />
              </div>
              <button className="px-4 py-3 border-2 border-slate-200 rounded-xl flex items-center justify-center gap-2 font-semibold text-slate-600 bg-white hover:bg-slate-50 transition-colors">
                <Filter size={18} /> Filtrar
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
              {filteredTickets.length > 0 ? (
                filteredTickets.map((t) => (
                  <div 
                    key={t.id}
                    onClick={() => { setSelectedTicketId(t.id); setView('chat'); }}
                    className={`p-5 rounded-2xl border-2 transition-all cursor-pointer flex justify-between items-center group relative overflow-hidden ${
                      t.unread ? 'border-blue-200 bg-blue-50/40 shadow-sm' : 'border-slate-100 bg-white hover:border-blue-100 hover:bg-slate-50/50'
                    }`}
                  >
                    {t.unread && <div className="absolute left-0 top-0 bottom-0 w-1 bg-blue-500"></div>}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-3 mb-1.5">
                        <h3 className="font-bold text-slate-900 truncate group-hover:text-blue-700 transition-colors">{t.subject}</h3>
                        <span className={`shrink-0 text-[10px] font-black uppercase px-2 py-0.5 rounded-md ${getStatusColor(t.status)}`}>
                          {t.status}
                        </span>
                      </div>
                      <p className="text-sm text-slate-500 truncate max-w-2xl">
                        {t.messages[t.messages.length - 1].text}
                      </p>
                      <div className="flex items-center gap-4 mt-4 text-xs text-slate-400 font-medium">
                        <span className="flex items-center gap-1.5"><Clock size={14} className="text-slate-300"/> {t.date}</span>
                        <span className="flex items-center gap-1.5"><User size={14} className="text-slate-300"/> {t.tutor}</span>
                      </div>
                    </div>
                    <div className="ml-4 flex items-center gap-3">
                      {t.unread && <div className="w-2.5 h-2.5 bg-blue-600 rounded-full shadow-lg shadow-blue-200 animate-pulse"></div>}
                      <ChevronLeft size={20} className="text-slate-300 rotate-180 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                ))
              ) : (
                <div className="flex flex-col items-center justify-center h-64 text-slate-400 space-y-4">
                  <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center">
                    <Search size={32} className="opacity-20" />
                  </div>
                  <p className="font-medium text-lg">Nenhum chamado encontrado</p>
                  <button onClick={() => setSearchTerm('')} className="text-blue-600 font-bold hover:underline">Limpar filtros</button>
                </div>
              )}
            </div>
          </div>
        )}

        {/* VIEW: CHAT INTERFACE */}
        {view === 'chat' && (
          <div className="flex-1 flex flex-col h-full animate-in slide-in-from-right-4 duration-300">
            <header className="p-4 border-b flex items-center justify-between bg-white/80 backdrop-blur-md z-10">
              <div className="flex items-center gap-3">
                <button onClick={() => setView('list')} className="p-2 hover:bg-slate-100 rounded-xl transition-colors">
                  <ChevronLeft size={24} className="text-slate-600" />
                </button>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center text-slate-600 border-2 border-white shadow-sm font-bold">
                    {selectedTicket?.tutor.charAt(selectedTicket.tutor.indexOf('.') + 2)}
                  </div>
                  <div>
                    <h2 className="font-bold text-slate-900 leading-tight">{selectedTicket?.subject}</h2>
                    <p className="text-xs text-green-600 font-bold flex items-center gap-1.5">
                      <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                      {selectedTicket?.tutor} • Online agora
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <button className="p-2 text-slate-400 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-all"><MoreVertical size={20} /></button>
              </div>
            </header>

            <div className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-6 bg-slate-50/50">
              {/* Data de hoje divisória */}
              <div className="flex justify-center">
                <span className="bg-slate-200/50 text-slate-500 text-[10px] uppercase font-black px-3 py-1 rounded-full">Hoje</span>
              </div>

              {selectedTicket?.messages.map((msg) => (
                <div key={msg.id} className={`flex flex-col ${msg.sender === 'student' ? 'items-end' : 'items-start'}`}>
                  <div className={`max-w-[85%] sm:max-w-md p-4 rounded-2xl shadow-sm relative group ${
                    msg.sender === 'student' 
                      ? 'bg-blue-600 text-white rounded-tr-none' 
                      : 'bg-white border border-slate-100 text-slate-800 rounded-tl-none'
                  }`}>
                    <p className="text-sm sm:text-base leading-relaxed">{msg.text}</p>
                  </div>
                  <div className="flex items-center gap-1 mt-1.5 px-1">
                    <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">{msg.time}</span>
                    {msg.sender === 'student' && <CheckCircle size={10} className="text-blue-500" />}
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex flex-col items-start animate-in fade-in duration-300">
                  <div className="bg-white border border-slate-100 p-4 rounded-2xl rounded-tl-none flex items-center gap-1 shadow-sm">
                    <div className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                    <div className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                    <div className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce"></div>
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            <div className="p-4 border-t bg-white">
              <form onSubmit={handleSendMessage} className="flex items-center gap-3 p-2 bg-slate-100/80 rounded-2xl border-2 border-transparent focus-within:border-blue-400 focus-within:bg-white transition-all duration-300">
                <button type="button" className="p-3 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-all">
                  <Paperclip size={20} />
                </button>
                <input 
                  type="text" 
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  placeholder="Escreva sua dúvida aqui..."
                  className="flex-1 bg-transparent py-2 px-1 focus:outline-none font-medium text-slate-700"
                />
                <button 
                  disabled={!newMessage.trim()}
                  className={`p-3 rounded-xl shadow-lg transition-all active:scale-95 flex items-center justify-center ${
                    newMessage.trim() ? 'bg-blue-600 text-white hover:bg-blue-700 shadow-blue-200' : 'bg-slate-300 text-slate-100 shadow-none'
                  }`}
                >
                  <SendHorizontal size={20} />
                </button>
              </form>
            </div>
          </div>
        )}

        {/* VIEW: NOVO CHAMADO */}
        {view === 'new' && (
          <div className="flex-1 flex flex-col h-full animate-in fade-in slide-in-from-right-4 duration-300 bg-white">
             <header className="p-6 border-b flex justify-between items-center bg-white sticky top-0 z-10">
              <div className="flex items-center gap-4">
                <button onClick={() => setView('list')} className="p-2 hover:bg-slate-100 rounded-xl transition-colors">
                  <X size={24} className="text-slate-600" />
                </button>
                <h1 className="text-2xl font-black text-slate-900 tracking-tight">Nova Dúvida</h1>
              </div>
            </header>

            <div className="flex-1 overflow-y-auto p-6 max-w-2xl mx-auto w-full">
              <form onSubmit={handleCreateTicket} className="space-y-6">
                <div>
                  <label className="block text-sm font-black text-slate-700 uppercase tracking-wider mb-2">Assunto da Dúvida</label>
                  <input 
                    required
                    type="text" 
                    placeholder="Ex: Erro no Protótipo da Atividade 2"
                    className="w-full px-4 py-4 rounded-xl border-2 border-slate-100 focus:border-blue-500 focus:outline-none transition-all bg-slate-50 font-medium"
                    value={newTicketForm.subject}
                    onChange={(e) => setNewTicketForm({...newTicketForm, subject: e.target.value})}
                  />
                </div>

                <div>
                  <label className="block text-sm font-black text-slate-700 uppercase tracking-wider mb-2">Selecionar Tutor</label>
                  <select 
                    className="w-full px-4 py-4 rounded-xl border-2 border-slate-100 focus:border-blue-500 focus:outline-none transition-all bg-slate-50 font-medium appearance-none"
                    value={newTicketForm.tutor}
                    onChange={(e) => setNewTicketForm({...newTicketForm, tutor: e.target.value})}
                  >
                    <option value="Prof. Ricardo">Prof. Ricardo (IHC)</option>
                    <option value="Tutora Maria">Tutora Maria (Design)</option>
                    <option value="Prof. André">Prof. André (Backend)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-black text-slate-700 uppercase tracking-wider mb-2">Sua Mensagem</label>
                  <textarea 
                    required
                    rows="5"
                    placeholder="Descreva detalhadamente sua dúvida..."
                    className="w-full px-4 py-4 rounded-xl border-2 border-slate-100 focus:border-blue-500 focus:outline-none transition-all bg-slate-50 font-medium resize-none"
                    value={newTicketForm.message}
                    onChange={(e) => setNewTicketForm({...newTicketForm, message: e.target.value})}
                  ></textarea>
                </div>

                <div className="pt-4 flex gap-4">
                  <button 
                    type="button"
                    onClick={() => setView('list')}
                    className="flex-1 py-4 rounded-2xl font-bold text-slate-500 hover:bg-slate-100 transition-all"
                  >
                    Cancelar
                  </button>
                  <button 
                    type="submit"
                    className="flex-[2] bg-blue-600 text-white py-4 rounded-2xl font-bold shadow-xl shadow-blue-100 hover:bg-blue-700 hover:-translate-y-1 transition-all active:scale-95"
                  >
                    Enviar Dúvida
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

      </main>
    </div>
  );
};

export default TiraDuvidasIHC;