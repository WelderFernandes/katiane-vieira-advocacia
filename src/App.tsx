import React, { useState } from 'react';
import { 
  Scale, 
  ShieldCheck, 
  Building2, 
  Briefcase, 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  ArrowRight, 
  ChevronRight, 
  CheckCircle2, 
  Menu, 
  X, 
  MessageSquare,
  Award,
  Sparkles
} from 'lucide-react';
import { siteContent } from './data';

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeArea, setActiveArea] = useState<string>(siteContent.practiceAreas[0].id);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    area: 'empresarial',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => {
      // Mensagem de sucesso
    }, 500);
  };

  const getAreaIcon = (iconName: string) => {
    switch (iconName) {
      case 'Building2': return <Building2 className="w-6 h-6 text-[#c5a880]" />;
      case 'ShieldAlert': return <ShieldCheck className="w-6 h-6 text-[#c5a880]" />;
      case 'Scale': return <Scale className="w-6 h-6 text-[#c5a880]" />;
      case 'Briefcase': return <Briefcase className="w-6 h-6 text-[#c5a880]" />;
      default: return <Scale className="w-6 h-6 text-[#c5a880]" />;
    }
  };

  return (
    <div className="min-h-screen overflow-x-clip bg-[#070b14] text-slate-100 font-sans selection:bg-[#c5a880] selection:text-[#070b14]">
      {/* Aviso de Dados Fictícios (Temporário para desenvolvimento) */}
      <div className="bg-[#121929] border-b border-[#c5a880]/20 py-2 px-4 text-center text-[11px] sm:text-xs leading-snug text-[#c5a880] flex items-center justify-center gap-2">
        <Sparkles className="w-3.5 h-3.5 text-[#c5a880]" />
        <span>Ambiente de Demonstração &bull; Dados fictícios <span className="hidden sm:inline">configuráveis para a Dra. Katiane Vieira Da Silva</span></span>
      </div>

      {/* Navegação Superior */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-[#070b14]/85 border-b border-white/5 transition-all">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 h-20 flex items-center justify-between">
          <a href="#" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-sm border border-[#c5a880]/40 flex items-center justify-center bg-[#0d1424] group-hover:border-[#c5a880] transition-colors shadow-sm">
              <Scale className="w-5 h-5 text-[#c5a880]" />
            </div>
            <div>
              <span className="font-serif text-xl md:text-2xl font-bold tracking-wide text-white block leading-tight">
                KATIANE VIEIRA
              </span>
              <span className="text-[10px] tracking-[0.25em] text-[#c5a880] uppercase font-medium">
                Advocacia & Consultoria
              </span>
            </div>
          </a>

          {/* Menu Desktop */}
          <nav className="hidden md:flex items-center gap-8 text-sm tracking-wide text-slate-300">
            <a href="#sobre" className="hover:text-[#c5a880] transition-colors">Sobre o Escritório</a>
            <a href="#atuacao" className="hover:text-[#c5a880] transition-colors">Áreas de Atuação</a>
            <a href="#metodo" className="hover:text-[#c5a880] transition-colors">Metodologia</a>
            <a href="#depoimentos" className="hover:text-[#c5a880] transition-colors">Reconhecimento</a>
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <a
              href="#contato"
              className="px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#070b14] bg-[#c5a880] hover:bg-[#d6bc96] transition-all rounded-sm shadow-md flex items-center gap-2 group"
            >
              <span>Agendar Consulta</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </a>
          </div>

          {/* Botão Mobile */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)} 
            className="md:hidden p-2 text-slate-400 hover:text-white"
            aria-label="Abrir menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Menu Mobile Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#0d1424] border-b border-white/10 px-6 py-6 flex flex-col gap-4 text-base">
            <a 
              href="#sobre" 
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 border-b border-white/5 text-slate-300 hover:text-[#c5a880]"
            >
              Sobre o Escritório
            </a>
            <a 
              href="#atuacao" 
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 border-b border-white/5 text-slate-300 hover:text-[#c5a880]"
            >
              Áreas de Atuação
            </a>
            <a 
              href="#metodo" 
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 border-b border-white/5 text-slate-300 hover:text-[#c5a880]"
            >
              Metodologia
            </a>
            <a 
              href="#depoimentos" 
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 border-b border-white/5 text-slate-300 hover:text-[#c5a880]"
            >
              Reconhecimento
            </a>
            <a 
              href="#contato" 
              onClick={() => setMobileMenuOpen(false)}
              className="mt-2 text-center py-3 bg-[#c5a880] text-[#070b14] font-semibold text-sm uppercase tracking-wider rounded-sm"
            >
              Agendar Consulta Estratégica
            </a>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="relative pt-12 pb-20 md:pt-20 md:pb-32 overflow-hidden border-b border-white/5">
        {/* Fundo com efeito de luz ambiente */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-[#c5a880]/8 blur-[140px] pointer-events-none rounded-full" />
        <div className="absolute -top-32 right-0 w-[500px] h-[500px] bg-blue-900/10 blur-[160px] pointer-events-none rounded-full" />

        <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            
            <div className="lg:col-span-7 space-y-8">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#c5a880]/30 bg-[#0d1424]/80 text-[#c5a880] text-xs font-medium tracking-wide">
                <Award className="w-3.5 h-3.5" />
                <span>Prática Jurídica Estratégica &bull; Padrão Boutique</span>
              </div>

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal leading-[1.12] text-white tracking-tight">
                Defesa implacável, <br />
                <span className="italic font-light gold-gradient-text">segurança absoluta</span> e discrição para o seu patrimônio.
              </h1>

              <p className="text-slate-400 text-base sm:text-lg leading-relaxed max-w-2xl font-light">
                {siteContent.lawyer.shortBio}
              </p>

              <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                <a
                  href="#contato"
                  className="px-8 py-4 bg-[#c5a880] hover:bg-[#d6bc96] text-[#070b14] font-semibold text-sm uppercase tracking-wider rounded-sm transition-all shadow-lg flex items-center justify-center gap-3 group text-center"
                >
                  <span>Solicitar Atendimento Sigiloso</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </a>
                <a
                  href="#atuacao"
                  className="px-8 py-4 border border-white/15 hover:border-[#c5a880]/50 hover:bg-white/[0.02] text-slate-300 hover:text-white font-medium text-sm tracking-wider rounded-sm transition-all text-center"
                >
                  Conhecer Especialidades
                </a>
              </div>

              {/* Selo OAB & Garantia de Sigilo */}
              <div className="pt-6 border-t border-white/5 flex flex-wrap items-center gap-6 text-xs text-slate-400">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#c5a880]" />
                  <span>{siteContent.lawyer.oab}</span>
                </div>
                <div className="w-1 h-1 rounded-full bg-slate-600 hidden sm:block" />
                <div>Sigilo profissional regido pelo Código de Ética e Disciplina da OAB</div>
              </div>
            </div>

            {/* Imagem / Card Visual de Prestígio */}
            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                {/* Moldura Dourada */}
                <div className="absolute -inset-1 rounded-sm border border-[#c5a880]/30 -rotate-1 opacity-70 pointer-events-none" />
                <div className="relative rounded-sm overflow-hidden bg-[#0d1424] border border-white/10 shadow-2xl">
                  <div className="aspect-[4/5] bg-gradient-to-t from-[#070b14] via-[#0d1424]/60 to-transparent relative flex flex-col justify-end p-8">
                    {/* Imagem de Fundo Sofisticada (Unsplash Editorial Law/Architecture) */}
                    <img 
                      src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=900&q=80" 
                      alt="Dra. Katiane Vieira Da Silva" 
                      className="absolute inset-0 w-full h-full object-cover object-top -z-10 brightness-[0.78] contrast-[1.08]"
                    />

                    <div className="space-y-3 relative z-10">
                      <div className="text-[#c5a880] text-xs font-semibold uppercase tracking-widest">
                        Sócia Fundadora
                      </div>
                      <h2 className="font-serif text-2xl font-bold text-white leading-tight">
                        {siteContent.lawyer.name}
                      </h2>
                      <p className="text-xs text-slate-300 leading-relaxed font-light">
                        Referência em negociações preventivas e no contencioso civil, empresarial e sucessório de grande envergadura.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Card Flutuante de Indicador */}
                <div className="absolute -bottom-6 -left-6 bg-[#0e1628]/95 backdrop-blur-md border border-[#c5a880]/30 p-4 rounded-sm shadow-xl hidden sm:flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-[#c5a880]/10 flex items-center justify-center border border-[#c5a880]/40">
                    <Scale className="w-5 h-5 text-[#c5a880]" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-white">Prática Jurídica de Elite</div>
                    <div className="text-[11px] text-[#c5a880]">Consultoria e Contencioso</div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Métricas e Indicadores de Autoridade */}
      <section className="bg-[#090f1d] border-b border-white/5 py-14">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {siteContent.metrics.map((item, idx) => (
              <div key={idx} className="space-y-1 group">
                <div className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white group-hover:text-[#c5a880] transition-colors">
                  {item.value}
                </div>
                <div className="text-sm font-semibold text-slate-200">
                  {item.label}
                </div>
                <div className="text-xs text-slate-500 font-light">
                  {item.detail}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sobre a Advogada e o Escritório */}
      <section id="sobre" className="py-16 md:py-28 relative">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-6 space-y-6">
              <div className="text-[#c5a880] text-xs font-semibold uppercase tracking-widest flex items-center gap-2">
                <span className="w-6 h-px bg-[#c5a880]" />
                <span>Perfil Institucional</span>
              </div>

              <h2 className="font-serif text-3xl sm:text-4xl font-normal text-white leading-tight">
                Excelência técnica com visão holística do negócio e das relações patrimoniais.
              </h2>

              <div className="space-y-4 text-slate-300 font-light text-base leading-relaxed">
                {siteContent.lawyer.fullBio.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>

              <div className="pt-4 grid sm:grid-cols-2 gap-4">
                {siteContent.lawyer.differentials.map((diff, i) => (
                  <div key={i} className="flex items-start gap-3 p-3 bg-[#0d1424]/60 border border-white/5 rounded-sm">
                    <CheckCircle2 className="w-4 h-4 text-[#c5a880] shrink-0 mt-0.5" />
                    <span className="text-xs text-slate-300 font-medium">{diff}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6 relative">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <div className="rounded-sm overflow-hidden border border-white/10 aspect-[3/4]">
                    <img 
                      src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=600&q=80" 
                      alt="Escritório de Advocacia" 
                      className="w-full h-full object-cover brightness-90 hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                  <div className="p-4 bg-[#0d1424] border border-[#c5a880]/30 rounded-sm">
                    <div className="text-xl font-serif font-bold text-white">Privacidade</div>
                    <div className="text-xs text-slate-400 mt-1">Ambientes reservados para consultas confidenciais e tomadas de decisão.</div>
                  </div>
                </div>

                <div className="space-y-4 pt-8">
                  <div className="p-4 bg-[#0d1424] border border-white/10 rounded-sm">
                    <div className="text-xl font-serif font-bold text-white">Estratégia</div>
                    <div className="text-xs text-slate-400 mt-1">Metodologia pautada na prevenção do litígio e segurança contratual.</div>
                  </div>
                  <div className="rounded-sm overflow-hidden border border-white/10 aspect-[3/4]">
                    <img 
                      src="https://images.unsplash.com/photo-1450133064473-71024230f91b?auto=format&fit=crop&w=600&q=80" 
                      alt="Biblioteca Jurídica" 
                      className="w-full h-full object-cover brightness-90 hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Áreas de Atuação Especializada */}
      <section id="atuacao" className="py-16 md:py-24 bg-[#090f1d] border-y border-white/5 relative">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <div className="text-[#c5a880] text-xs font-semibold uppercase tracking-widest inline-flex items-center gap-2">
              <span className="w-6 h-px bg-[#c5a880]" />
              <span>Expertise & Soluções</span>
              <span className="w-6 h-px bg-[#c5a880]" />
            </div>
            <h2 className="font-serif text-3xl sm:text-5xl font-normal text-white">
              Áreas de Atuação Especializada
            </h2>
            <p className="text-slate-400 font-light text-sm sm:text-base">
              Atuação direcionada aos setores de maior impacto econômico e patrimonial, garantindo assessoramento completo em todas as esferas.
            </p>
          </div>

          <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-6">
            {siteContent.practiceAreas.map((area) => {
              const isSelected = activeArea === area.id;
              return (
                <div
                  key={area.id}
                  onClick={() => setActiveArea(area.id)}
                  className={`cursor-pointer rounded-sm p-6 sm:p-8 transition-all flex flex-col justify-between border ${
                    isSelected 
                      ? 'bg-[#0f182c] border-[#c5a880] shadow-xl' 
                      : 'bg-[#0b1220] border-white/5 hover:border-white/20 hover:bg-[#0d1526]'
                  }`}
                >
                  <div className="space-y-4">
                    <div className="w-12 h-12 rounded-sm bg-[#141f36] flex items-center justify-center border border-white/5">
                      {getAreaIcon(area.icon)}
                    </div>
                    <div>
                      <span className="text-[11px] font-semibold tracking-wider text-[#c5a880] uppercase block">
                        {area.subtitle}
                      </span>
                      <h3 className="font-serif text-xl font-bold text-white mt-1 leading-snug">
                        {area.title}
                      </h3>
                    </div>
                    <p className="text-xs text-slate-400 font-light leading-relaxed">
                      {area.description}
                    </p>
                  </div>

                  <div className="pt-6 mt-6 border-t border-white/5 space-y-2">
                    {area.highlights.map((h, i) => (
                      <div key={i} className="flex items-center gap-2 text-[11px] text-slate-300">
                        <ChevronRight className="w-3 h-3 text-[#c5a880]" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Chamada para consulta específica */}
          <div className="mt-12 text-center">
            <a 
              href="#contato"
              className="inline-flex items-center gap-2 text-xs font-semibold text-[#c5a880] hover:text-white uppercase tracking-wider transition-colors"
            >
              <span>Necessita de suporte em outra matéria jurídica? Consulte nossa equipe</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>

        </div>
      </section>

      {/* Metodologia de Trabalho */}
      <section id="metodo" className="py-16 md:py-24 relative">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          
          <div className="max-w-2xl mb-16 space-y-3">
            <div className="text-[#c5a880] text-xs font-semibold uppercase tracking-widest">
              Padrão Operacional
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-normal text-white">
              Como conduzimos cada caso
            </h2>
            <p className="text-slate-400 font-light text-sm">
              Processo estruturado para proporcionar máxima transparência, celeridade e precisão estratégica.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {siteContent.steps.map((step, idx) => (
              <div key={idx} className="relative p-6 bg-[#0a101d] border border-white/5 rounded-sm hover:border-[#c5a880]/30 transition-colors">
                <div className="font-serif text-3xl font-light text-[#c5a880]/40 mb-4">
                  {step.number}
                </div>
                <h3 className="font-serif text-lg font-bold text-white mb-2">
                  {step.title}
                </h3>
                <p className="text-xs text-slate-400 font-light leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Depoimentos e Reconhecimento */}
      <section id="depoimentos" className="py-16 md:py-24 bg-[#090f1d] border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <div className="text-[#c5a880] text-xs font-semibold uppercase tracking-widest">
              Confiança Consolidada
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-normal text-white">
              O que dizem os clientes
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {siteContent.testimonials.map((t, idx) => (
              <div key={idx} className="p-8 bg-[#0b1220] border border-white/5 rounded-sm flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div className="text-[#c5a880] text-2xl font-serif leading-none">“</div>
                  <p className="text-sm text-slate-300 font-light italic leading-relaxed">
                    {t.quote}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/5">
                  <div className="font-serif font-bold text-white text-base">
                    {t.author}
                  </div>
                  <div className="text-xs text-[#c5a880]">
                    {t.role}
                  </div>
                  <div className="text-[10px] text-slate-500 mt-0.5">
                    {t.context}
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Seção de Contato e Agendamento */}
      <section id="contato" className="py-16 md:py-28 relative">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          
          <div className="grid lg:grid-cols-12 gap-12">
            
            <div className="lg:col-span-5 space-y-8">
              <div className="space-y-3">
                <div className="text-[#c5a880] text-xs font-semibold uppercase tracking-widest">
                  Atendimento Exclusivo
                </div>
                <h2 className="font-serif text-3xl sm:text-4xl font-normal text-white leading-tight">
                  Inicie a proteção estratégica dos seus interesses.
                </h2>
                <p className="text-slate-400 text-sm font-light leading-relaxed">
                  Entre em contato para agendarmos uma conferência presencial ou remota com total reserva e confidencialidade.
                </p>
              </div>

              <div className="space-y-4 text-sm text-slate-300">
                <div className="flex items-start gap-4 p-4 bg-[#0d1424] border border-white/5 rounded-sm">
                  <Phone className="w-5 h-5 text-[#c5a880] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-white">Telefone & WhatsApp</div>
                    <div className="text-xs text-slate-400 mt-0.5">{siteContent.contact.phone} | {siteContent.contact.whatsapp}</div>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 bg-[#0d1424] border border-white/5 rounded-sm">
                  <Mail className="w-5 h-5 text-[#c5a880] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-white">E-mail Institucional</div>
                    <div className="text-xs text-slate-400 mt-0.5">{siteContent.contact.email}</div>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 bg-[#0d1424] border border-white/5 rounded-sm">
                  <MapPin className="w-5 h-5 text-[#c5a880] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-white">Endereço</div>
                    <div className="text-xs text-slate-400 mt-0.5">{siteContent.contact.address}</div>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 bg-[#0d1424] border border-white/5 rounded-sm">
                  <Clock className="w-5 h-5 text-[#c5a880] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-white">Horário de Atendimento</div>
                    <div className="text-xs text-slate-400 mt-0.5">{siteContent.contact.officeHours}</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Formulário de Contato */}
            <div className="lg:col-span-7 bg-[#0d1424] border border-white/10 p-8 sm:p-10 rounded-sm shadow-2xl relative">
              <h3 className="font-serif text-2xl font-bold text-white mb-2">
                Solicitação de Consulta
              </h3>
              <p className="text-xs text-slate-400 font-light mb-6">
                Preencha os campos abaixo. Retornaremos o contato em até 2 horas úteis.
              </p>

              {formSubmitted ? (
                <div className="py-12 text-center space-y-4">
                  <div className="w-12 h-12 rounded-full bg-[#c5a880]/20 border border-[#c5a880] mx-auto flex items-center justify-center">
                    <CheckCircle2 className="w-6 h-6 text-[#c5a880]" />
                  </div>
                  <h4 className="font-serif text-2xl font-bold text-white">Solicitação Recebida com Sucesso</h4>
                  <p className="text-sm text-slate-300 max-w-md mx-auto font-light">
                    Agradecemos seu contato. Nossa equipe entrará em contato através dos dados fornecidos para confirmar o horário de sua consulta.
                  </p>
                  <button
                    onClick={() => {
                      setFormSubmitted(false);
                      setFormData({ name: '', email: '', phone: '', area: 'empresarial', message: '' });
                    }}
                    className="mt-4 px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#070b14] bg-[#c5a880] rounded-sm hover:bg-[#d6bc96] transition-colors"
                  >
                    Nova Solicitação
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-medium text-slate-300 uppercase tracking-wider mb-2">
                        Nome Completo *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Ex: Roberto Silveira"
                        className="w-full bg-[#080d17] border border-white/10 rounded-sm px-4 py-3 text-sm text-white focus:outline-none focus:border-[#c5a880] transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-slate-300 uppercase tracking-wider mb-2">
                        Telefone / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="(11) 90000-0000"
                        className="w-full bg-[#080d17] border border-white/10 rounded-sm px-4 py-3 text-sm text-white focus:outline-none focus:border-[#c5a880] transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-medium text-slate-300 uppercase tracking-wider mb-2">
                        E-mail de Contato *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="roberto@empresa.com.br"
                        className="w-full bg-[#080d17] border border-white/10 rounded-sm px-4 py-3 text-sm text-white focus:outline-none focus:border-[#c5a880] transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-slate-300 uppercase tracking-wider mb-2">
                        Área de Interesse
                      </label>
                      <select
                        value={formData.area}
                        onChange={(e) => setFormData({ ...formData, area: e.target.value })}
                        className="w-full bg-[#080d17] border border-white/10 rounded-sm px-4 py-3 text-sm text-white focus:outline-none focus:border-[#c5a880] transition-colors"
                      >
                        <option value="empresarial">Direito Corporativo & Contratos</option>
                        <option value="familia">Direito de Família & Sucessões</option>
                        <option value="civil">Direito Civil & Contencioso</option>
                        <option value="trabalhista">Direito Trabalhista Executivo</option>
                        <option value="outro">Outro assunto confidencial</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-300 uppercase tracking-wider mb-2">
                      Resumo da Demanda (Opcional & Confidencial)
                    </label>
                    <textarea
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Breve resumo da situação ou objetivo para direcionamento da consulta..."
                      className="w-full bg-[#080d17] border border-white/10 rounded-sm px-4 py-3 text-sm text-white focus:outline-none focus:border-[#c5a880] transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 bg-[#c5a880] hover:bg-[#d6bc96] text-[#070b14] font-bold text-xs uppercase tracking-widest rounded-sm transition-all shadow-lg flex items-center justify-center gap-2 group cursor-pointer"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Enviar Solicitação de Consulta</span>
                  </button>
                </form>
              )}
            </div>

          </div>

        </div>
      </section>

      {/* Rodapé Corporativo */}
      <footer className="bg-[#05080f] border-t border-white/5 py-12 text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-sm border border-[#c5a880]/30 flex items-center justify-center bg-[#070b14]">
              <Scale className="w-4 h-4 text-[#c5a880]" />
            </div>
            <div>
              <div className="font-serif font-bold text-slate-200">DRA. KATIANE VIEIRA DA SILVA</div>
              <div className="text-[10px] text-slate-400">{siteContent.lawyer.oab}</div>
            </div>
          </div>

          <div className="text-center md:text-right space-y-1">
            <p>&copy; {new Date().getFullYear()} Katiane Vieira Advocacia. Todos os direitos reservados.</p>
            <p className="text-[10px] text-slate-600">Este site respeita as diretrizes do Provimento nº 205/2021 da OAB para divulgação de serviços advocatícios.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
