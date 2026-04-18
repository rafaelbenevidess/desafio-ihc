import React, { useState, useEffect, useRef } from 'react';
import { 
    ShieldCheck, AlertTriangle, ChevronRight, Info, ArrowLeft, 
    User, Globe, MapPin, Search, CarFront, AlertOctagon, 
    CloudLightning, Accessibility, Tractor, HeartHandshake, 
    PawPrint, FileQuestion, FileCheck, Home, ShieldAlert, 
    Check, Phone, X, CheckCircle2, Monitor, ExternalLink, Megaphone, Wallet
} from 'lucide-react';

const DelegaciaSC = () => {
    const [currentStep, setCurrentStep] = useState(0); 
    const [isCidadao, setIsCidadao] = useState(null);
    const [selectedFact, setSelectedFact] = useState(null);
    const [showDetailModal, setShowDetailModal] = useState(false);
    const userIp = '45.70.167.42';

    const steps = [
        "Fato Ocorrido", "Mais Informações do Fato", "Data e Hora do Fato", 
        "Local do Fato", "Envolvidos", "Medidas Protetivas", 
        "Objetos", "Relato do Fato", "Mídias", "Confirmação"
    ];

    const facts = [
        { id: 1, icon: <CarFront size={28} strokeWidth={1.5} />, title: 'Acidente de Trânsito', desc: 'Acidente envolvendo veículo automotor.' },
        { id: 2, icon: <Megaphone size={28} strokeWidth={1.5} />, title: 'Ameaça, Calúnia, Injúria ou Difamação', desc: 'Registro destinado a Ameaça, Calúnia, Injúria ou Difamação.', hasDetails: true },
        { id: 3, icon: <Tractor size={28} strokeWidth={1.5} />, title: 'Crime contra o Agronegócio', desc: 'Ocorrência relacionada à agricultura, pecuária, insumos ou conflitos agrários.' },
        { id: 4, icon: <HeartHandshake size={28} strokeWidth={1.5} />, title: 'Crime contra Pessoa Idosa', desc: 'Ocorrências envolvendo crimes cometidos contra pessoa idosa.' },
        { id: 5, icon: <CloudLightning size={28} strokeWidth={1.5} />, title: 'Dano Natural', desc: 'Dano provocado por fenômenos naturais (enchente, vendaval, etc).' },
        { id: 6, icon: <Accessibility size={28} strokeWidth={1.5} />, title: 'Discriminação PCD', desc: 'Denunciar prática ou incitação de discriminação de pessoa com deficiência.' },
        { id: 7, icon: <Wallet size={28} strokeWidth={1.5} />, title: 'Furto e Roubo', desc: 'Subtração de bens. NOTA: Veículos apenas presencialmente.', isRestricted: true },
        { id: 8, icon: <PawPrint size={28} strokeWidth={1.5} />, title: 'Maus-tratos contra Animais', desc: 'Denunciar abuso, maus-tratos ou mutilação de animais.' },
        { id: 9, icon: <FileQuestion size={28} strokeWidth={1.5} />, title: 'Perda de Documentos/Objetos', desc: 'A perda é caracterizada por um extravio, sumiço ou desaparecimento.' },
        { id: 10, icon: <FileCheck size={28} strokeWidth={1.5} />, title: 'Recuperação de Documentos', desc: 'Registre aqui o encontro do documento ou objeto que você registrou a perda.' },
        { id: 11, icon: <Home size={28} strokeWidth={1.5} />, title: 'Violência Doméstica', desc: 'Ação ou omissão no âmbito doméstico ou familiar.', hasDetails: true },
        { id: 12, icon: <ShieldAlert size={28} strokeWidth={1.5} />, title: 'Outras Ocorrências', desc: 'Comunicação de outros fatos, não listados nos boletins anteriores.' }
    ];

    const handleFactClick = (fact) => {
        setSelectedFact(fact);
        if (fact.hasDetails || fact.isRestricted) {
            setShowDetailModal(true);
        } else {
            setCurrentStep(2); // Avança no fluxo mockado
            window.scrollTo(0,0);
        }
    };

    return (
        <div className="min-h-screen flex flex-col bg-slate-50 font-sans text-slate-900 selection:bg-red-200 selection:text-red-900">
            
            {/* Header Institucional Moderno */}
            <header className="bg-slate-900 border-b border-slate-800 sticky top-0 z-50 shadow-md">
                <div className="max-w-[1400px] mx-auto px-6 h-24 flex justify-between items-center">
                    <div className="flex items-center gap-5">
                        <div className="bg-white/10 p-3 rounded-2xl backdrop-blur-sm border border-white/10">
                            <ShieldCheck size={32} className="text-white" strokeWidth={1.5} />
                        </div>
                        <div>
                            <h1 className="text-2xl font-black uppercase tracking-tight text-white leading-none">Delegacia Virtual</h1>
                            <p className="text-[11px] font-bold text-slate-400 uppercase tracking-[0.25em] mt-1.5">Polícia Civil • Santa Catarina</p>
                        </div>
                    </div>
                    <div className="hidden md:flex items-center gap-6">
                        <div className="text-right">
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Canais de Emergência</p>
                            <div className="flex gap-4">
                                <p className="text-sm font-bold text-white"><span className="text-red-500 mr-1">197</span>Polícia Civil</p>
                                <p className="text-sm font-bold text-white"><span className="text-red-500 mr-1">181</span>Denúncia</p>
                            </div>
                        </div>
                    </div>
                </div>
            </header>

            <div className="flex-1 max-w-[1400px] mx-auto w-full flex mt-10 gap-12 px-6">
                
                {/* Sidebar - Etapas (Clean UI) */}
                <aside className="hidden lg:block w-[300px] shrink-0">
                    <div className="sticky top-32">
                        <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] mb-6 px-2">Progresso do Registro</h3>
                        <div className="relative border-l-2 border-slate-200 ml-4 space-y-6 pb-4">
                            {steps.map((s, i) => (
                                <div key={i} className="relative flex items-center group">
                                    <div className={`absolute -left-[17px] w-8 h-8 rounded-full border-4 border-slate-50 flex items-center justify-center transition-colors duration-300 ${
                                        currentStep === i 
                                        ? 'bg-red-600 shadow-lg shadow-red-600/30 ring-2 ring-red-600/20' 
                                        : currentStep > i 
                                            ? 'bg-slate-800' 
                                            : 'bg-slate-200'
                                    }`}>
                                        {currentStep > i ? <Check size={14} className="text-white" strokeWidth={3} /> : <span className={`text-[10px] font-bold ${currentStep === i ? 'text-white' : 'text-slate-500'}`}>{i + 1}</span>}
                                    </div>
                                    <span className={`pl-8 text-[13px] transition-colors duration-300 ${
                                        currentStep === i ? 'text-slate-900 font-black' : 'text-slate-500 font-medium group-hover:text-slate-700'
                                    }`}>{s}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </aside>

                {/* Conteúdo Principal */}
                <main className="flex-1 pb-24 min-w-0">
                    
                    {/* PASSO 0: TERMOS E REQUISITOS */}
                    {currentStep === 0 && (
                        <div className="max-w-3xl animate-in fade-in slide-in-from-bottom-8 duration-700 space-y-8">
                            <div className="mb-10">
                                <h2 className="text-4xl font-black text-slate-900 tracking-tighter mb-3">Antes de Iniciar</h2>
                                <p className="text-lg text-slate-500 font-medium">Leia atentamente as diretrizes para garantir a validade do seu registro.</p>
                            </div>

                            <div className="bg-white rounded-[2rem] p-8 md:p-10 shadow-sm border border-slate-200/60 space-y-10 relative overflow-hidden">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-slate-50 rounded-bl-full -z-10"></div>

                                <section className="space-y-5 relative z-10">
                                    <div className="flex items-center gap-3 text-red-600">
                                        <AlertTriangle size={24} />
                                        <h3 className="font-black uppercase tracking-widest text-sm">Atenção às Exceções</h3>
                                    </div>
                                    <p className="text-sm text-slate-600 leading-relaxed font-medium">
                                        É possível a comunicação via internet de TODOS OS FATOS atendidos pela Polícia Civil de SC, <strong className="text-slate-900">EXCETO</strong> os crimes abaixo, cujo atendimento é estritamente <strong className="text-slate-900">presencial</strong>:
                                    </p>
                                    <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100">
                                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-4 text-[12px] font-bold text-slate-600 uppercase tracking-tight">
                                            <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-red-500"></div> Homicídio</li>
                                            <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-red-500"></div> Latrocínio</li>
                                            <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-red-500"></div> Sequestro / Cárcere Privado</li>
                                            <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-red-500"></div> Extorsão com Sequestro</li>
                                            <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-red-500"></div> Furto/Roubo de Veículos</li>
                                            <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-red-500"></div> Estupro</li>
                                        </ul>
                                    </div>
                                </section>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 border-t border-slate-100 pt-8">
                                    <div className="space-y-4">
                                        <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest">Requisitos Mínimos</h3>
                                        <ul className="text-[13px] text-slate-700 font-semibold space-y-3">
                                            <li className="flex items-start gap-2"><CheckCircle2 size={16} className="text-emerald-500 shrink-0 mt-0.5" /> Ser maior de 18 anos.</li>
                                            <li className="flex items-start gap-2"><CheckCircle2 size={16} className="text-emerald-500 shrink-0 mt-0.5" /> Possuir e-mail válido.</li>
                                            <li className="flex items-start gap-2"><CheckCircle2 size={16} className="text-emerald-500 shrink-0 mt-0.5" /> Fato ocorrido em Santa Catarina.</li>
                                        </ul>
                                    </div>
                                    <div className="space-y-4">
                                        <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest">Segurança e Validade</h3>
                                        <p className="text-[12px] text-slate-600 font-medium leading-relaxed">
                                            A comunicação produzirá efeitos apenas após a homologação. A falsa comunicação de crime possui pena prevista no <strong className="text-slate-900">Art. 340 do Código Penal</strong>.
                                        </p>
                                        <div className="inline-flex items-center gap-2 bg-slate-100 px-3 py-1.5 rounded-lg border border-slate-200">
                                            <Monitor size={14} className="text-slate-400" />
                                            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">IP Registrado:</span>
                                            <code className="text-xs font-black text-slate-800">{userIp}</code>
                                        </div>
                                    </div>
                                </div>

                                <div className="pt-2">
                                    <a href="#" className="inline-flex items-center gap-2 text-[12px] font-bold text-blue-600 bg-blue-50 px-4 py-2 rounded-xl hover:bg-blue-100 transition-colors">
                                        <ExternalLink size={14} /> Fui vítima de fraude financeira (Pix)? Acesse o guia do Banco Central.
                                    </a>
                                </div>
                            </div>

                            {/* IDENTIFICAÇÃO - Radio Cards Modernos */}
                            <div className="space-y-5">
                                <h4 className="text-sm font-black text-slate-900 uppercase tracking-widest px-2">Identificação Principal</h4>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <button 
                                        onClick={() => setIsCidadao(true)}
                                        className={`relative p-6 rounded-2xl border-2 text-left transition-all duration-200 focus-visible:outline-none ${
                                            isCidadao === true 
                                            ? 'border-slate-900 bg-white shadow-xl shadow-slate-200/50 ring-1 ring-slate-900' 
                                            : 'border-slate-200 bg-white hover:border-slate-300 hover:shadow-md'
                                        }`}
                                    >
                                        <div className="flex justify-between items-start mb-4">
                                            <div className={`p-3 rounded-xl transition-colors ${isCidadao === true ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-400'}`}>
                                                <User size={24} />
                                            </div>
                                            <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors ${isCidadao === true ? 'border-slate-900' : 'border-slate-300'}`}>
                                                {isCidadao === true && <div className="w-2.5 h-2.5 bg-slate-900 rounded-full" />}
                                            </div>
                                        </div>
                                        <h5 className={`font-black text-base transition-colors ${isCidadao === true ? 'text-slate-900' : 'text-slate-600'}`}>Cidadão Brasileiro</h5>
                                        <p className="text-xs text-slate-500 font-medium mt-1">Possuo número de CPF ativo.</p>
                                    </button>

                                    <button 
                                        onClick={() => setIsCidadao(false)}
                                        className={`relative p-6 rounded-2xl border-2 text-left transition-all duration-200 focus-visible:outline-none ${
                                            isCidadao === false 
                                            ? 'border-slate-900 bg-white shadow-xl shadow-slate-200/50 ring-1 ring-slate-900' 
                                            : 'border-slate-200 bg-white hover:border-slate-300 hover:shadow-md'
                                        }`}
                                    >
                                        <div className="flex justify-between items-start mb-4">
                                            <div className={`p-3 rounded-xl transition-colors ${isCidadao === false ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-400'}`}>
                                                <Globe size={24} />
                                            </div>
                                            <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors ${isCidadao === false ? 'border-slate-900' : 'border-slate-300'}`}>
                                                {isCidadao === false && <div className="w-2.5 h-2.5 bg-slate-900 rounded-full" />}
                                            </div>
                                        </div>
                                        <h5 className={`font-black text-base transition-colors ${isCidadao === false ? 'text-slate-900' : 'text-slate-600'}`}>Estrangeiro</h5>
                                        <p className="text-xs text-slate-500 font-medium mt-1">Não possuo documentação brasileira.</p>
                                    </button>
                                </div>
                            </div>

                            <div className="pt-4">
                                <button 
                                    disabled={isCidadao === null}
                                    onClick={() => { setCurrentStep(1); window.scrollTo(0,0); }}
                                    className="w-full py-5 bg-red-600 text-white rounded-2xl font-black text-base hover:bg-red-700 transition-all shadow-lg shadow-red-600/20 disabled:opacity-40 disabled:shadow-none disabled:cursor-not-allowed uppercase tracking-widest flex items-center justify-center gap-3 active:scale-[0.98]"
                                >
                                    Estou ciente e quero continuar <ChevronRight size={20}/>
                                </button>
                            </div>
                        </div>
                    )}

                    {/* PASSO 1: SELEÇÃO DE FATO */}
                    {currentStep === 1 && (
                        <div className="space-y-8 animate-in fade-in slide-in-from-right-8 duration-500">
                            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
                                <div>
                                    <button onClick={() => setCurrentStep(0)} className="text-slate-400 font-black text-[10px] uppercase tracking-widest flex items-center gap-2 mb-6 hover:text-slate-800 transition-colors bg-white px-3 py-1.5 rounded-lg border border-slate-200 shadow-sm"><ArrowLeft size={14}/> Voltar aos Termos</button>
                                    <h2 className="text-4xl font-black text-slate-900 tracking-tighter mb-2">Fato Ocorrido</h2>
                                    <p className="text-slate-500 font-medium text-lg">Selecione o crime ou fato que melhor descreve a sua situação.</p>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                                {facts.map(f => (
                                    <button 
                                        key={f.id} 
                                        onClick={() => handleFactClick(f)} 
                                        className="group flex flex-col items-start p-6 bg-white border border-slate-200 rounded-2xl text-left transition-all duration-300 hover:border-slate-800 hover:shadow-xl focus-visible:outline-none"
                                    >
                                        <div className="flex w-full justify-between items-start mb-5">
                                            <div className="w-14 h-14 bg-slate-50 border border-slate-100 text-slate-700 rounded-2xl flex items-center justify-center shrink-0 group-hover:bg-slate-900 group-hover:text-white group-hover:border-slate-900 transition-all duration-300 shadow-sm">
                                                {f.icon}
                                            </div>
                                            {(f.hasDetails || f.isRestricted) && (
                                                <div className="bg-slate-50 p-2 rounded-full text-slate-400 group-hover:text-slate-900 group-hover:bg-slate-100 transition-colors" title="Atenção necessária">
                                                    <Info size={16} />
                                                </div>
                                            )}
                                        </div>
                                        <div className="flex-1">
                                            <h3 className="text-base font-black text-slate-900 mb-2 leading-tight group-hover:text-red-600 transition-colors">{f.title}</h3>
                                            <p className="text-[13px] text-slate-500 leading-relaxed font-medium">{f.desc}</p>
                                        </div>
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* MOCK STEP 2 (Para demonstração de fluxo) */}
                    {currentStep === 2 && (
                        <div className="text-center py-32 space-y-6 animate-in fade-in slide-in-from-right-8 duration-500">
                            <div className="w-24 h-24 bg-green-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-lg shadow-emerald-100">
                                <CheckCircle2 size={48} />
                            </div>
                            <h2 className="text-4xl font-black text-slate-900 tracking-tighter">Atendimento Iniciado!</h2>
                            <p className="text-slate-500 font-medium text-lg">O usuário prosseguirá para a tela de Dados do Ocorrido com este novo padrão visual.</p>
                            <button onClick={() => setCurrentStep(1)} className="text-blue-600 font-bold hover:underline mt-4 inline-block">Voltar para Fatos</button>
                        </div>
                    )}
                </main>
            </div>

            {/* MODAL DE ATENÇÃO JURÍDICA E RESTRIÇÕES */}
            {showDetailModal && selectedFact && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-slate-900/60 backdrop-blur-md animate-in fade-in duration-200">
                    <div className="bg-white rounded-[2.5rem] w-full max-w-2xl shadow-2xl overflow-hidden border border-slate-200 flex flex-col max-h-[90vh] animate-in zoom-in-95 duration-200">
                        
                        <header className="px-8 py-6 bg-slate-50 border-b border-slate-100 flex items-center justify-between shrink-0">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-yellow-100 text-yellow-600 rounded-full flex items-center justify-center shadow-inner">
                                    <AlertTriangle size={20} />
                                </div>
                                <h3 className="font-black text-slate-900 text-lg uppercase tracking-tight">Aviso Importante</h3>
                            </div>
                            <button onClick={() => setShowDetailModal(false)} className="w-10 h-10 flex items-center justify-center rounded-full bg-white border border-slate-200 text-slate-400 hover:bg-slate-100 hover:text-slate-900 transition-colors"><X size={20} /></button>
                        </header>
                        
                        <div className="p-8 overflow-y-auto bg-white flex-1 space-y-6">
                            <div className="bg-[#fff9e6] border border-[#eab308] rounded-2xl p-6 shadow-sm">
                                <p className="text-xs font-black text-[#854d0e] leading-relaxed uppercase mb-4 text-justify">
                                    A Polícia Civil alerta que a falsidade ideológica, a denunciação caluniosa e a comunicação falsa de crime constituem infrações previstas nos artigos 299, 339 e 340 do Código Penal Brasileiro.
                                </p>
                                
                                {selectedFact.id === 2 && (
                                    <div className="bg-white/60 p-5 rounded-xl space-y-3 text-[12px] text-[#713f12] font-medium border border-[#fde047]/50 shadow-sm">
                                        <p className="text-[11px] font-black uppercase border-b border-[#fef08a] pb-2 mb-3 text-[#422006]">Este registro destina-se a:</p>
                                        <p><strong className="text-[#854d0e]">Art. 147</strong> - Ameaçar alguém, por palavra ou gesto, de causar-lhe mal injusto e grave.</p>
                                        <p><strong className="text-[#854d0e]">Art. 138</strong> - Caluniar alguém, imputando-lhe falsamente fato definido como crime.</p>
                                        <p><strong className="text-[#854d0e]">Art. 140</strong> - Injuriar alguém, ofendendo-lhe a dignidade ou o decoro.</p>
                                        <p><strong className="text-[#854d0e]">Art. 139</strong> - Difamar alguém, imputando-lhe fato ofensivo à sua reputação.</p>
                                    </div>
                                )}

                                {selectedFact.isRestricted && (
                                    <div className="bg-red-50 border border-red-200 p-5 rounded-xl mt-4 shadow-sm">
                                        <p className="text-sm font-black text-red-700 flex items-start gap-2">
                                            <Info size={18} className="shrink-0 mt-0.5" />
                                            ATENÇÃO: O registro de FURTO ou ROUBO de VEÍCULOS deve ser feito presencialmente em uma Delegacia de Polícia.
                                        </p>
                                    </div>
                                )}

                                <div className="text-[11px] text-[#854d0e] font-medium space-y-2 mt-5">
                                    <p className="flex gap-2"><Check size={14} className="shrink-0" /> Este registro depois de homologado será encaminhado à Delegacia local.</p>
                                    <p className="flex gap-2"><Check size={14} className="shrink-0" /> O usuário poderá ser procurado por policiais para maiores detalhes.</p>
                                </div>
                            </div>
                        </div>
                        
                        <footer className="px-8 py-5 bg-slate-50 border-t border-slate-100 flex flex-col sm:flex-row justify-end gap-3 shrink-0">
                            <button onClick={() => setShowDetailModal(false)} className="px-6 py-3.5 bg-white border border-slate-300 text-slate-700 text-sm font-bold rounded-xl hover:bg-slate-100 transition-colors w-full sm:w-auto">
                                Cancelar
                            </button>
                            {!selectedFact.isRestricted && (
                                <button onClick={() => { setShowDetailModal(false); setCurrentStep(2); window.scrollTo(0,0); }} className="px-8 py-3.5 bg-slate-900 text-white text-sm font-bold rounded-xl hover:bg-black transition-colors shadow-lg shadow-slate-900/20 flex items-center justify-center gap-2 w-full sm:w-auto">
                                    Confirmar e Abrir B.O. <ChevronRight size={16} />
                                </button>
                            )}
                        </footer>
                    </div>
                </div>
            )}

            {/* Rodapé Moderno */}
            <footer className="bg-slate-900 border-t border-slate-800 mt-auto py-12 text-slate-400">
                <div className="max-w-[1400px] mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-10 items-center">
                    <div className="space-y-3">
                        <div className="flex items-center gap-2 text-white font-bold">
                            <ShieldCheck size={24} />
                            <span>Polícia Civil de SC</span>
                        </div>
                        <p className="text-[12px] font-medium leading-relaxed">© 2026 Delegacia Virtual de Santa Catarina. <br/>Tecnologia e Inteligência SSP/SC.</p>
                    </div>

                    <div className="flex flex-col items-center justify-center text-center space-y-3">
                        <div className="inline-flex items-center gap-2 bg-slate-800 text-slate-300 px-4 py-1.5 rounded-full font-black text-[10px] uppercase tracking-widest border border-slate-700 shadow-inner">
                            <Phone size={12} className="text-red-500" /> Canais de Denúncia
                        </div>
                        <div className="flex items-center justify-center gap-6">
                            <p className="text-2xl font-black text-white">197 <span className="block text-[9px] text-slate-500 uppercase tracking-widest">Polícia Civil</span></p>
                            <div className="w-[1px] h-8 bg-slate-700"></div>
                            <p className="text-2xl font-black text-white">181 <span className="block text-[9px] text-slate-500 uppercase tracking-widest">Disque Denúncia</span></p>
                        </div>
                    </div>

                    <div className="flex flex-col md:items-end gap-4">
                        <div className="flex items-center gap-4">
                            <button className="text-[12px] font-bold text-white hover:text-red-400 transition-colors underline underline-offset-4">Lista de Delegacias</button>
                            <span className="text-slate-700">•</span>
                            <button className="text-[12px] font-bold text-white hover:text-red-400 transition-colors underline underline-offset-4">Dúvidas Frequentes</button>
                        </div>
                        <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/1/1a/Brasão_de_Santa_Catarina.svg/1200px-Brasão_de_Santa_Catarina.svg.png" alt="Brasão SC" className="h-10 opacity-30 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-500" />
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default DelegaciaSC;