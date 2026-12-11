import { useState } from 'react';
import { ArrowUpRight, Check, Menu, X } from 'lucide-react';
import {
  ARCHITECTURAL_HIGHLIGHTS,
  INTEREST_FORM_URL,
  LEISURE_AMENITIES,
  NEIGHBORHOOD_DISTANCES,
  UNIT_TYPOLOGIES,
  type UnitTypology,
} from './data/apartments';
import { ResilientImage } from './components/ResilientImage';
import { FloorPlanSchematic } from './components/FloorPlanSchematic';

export default function App() {
  const [selectedUnitId, setSelectedUnitId] = useState<UnitTypology['id']>('2-suites');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const selectedUnit =
    UNIT_TYPOLOGIES.find((unit) => unit.id === selectedUnitId) ?? UNIT_TYPOLOGIES[0];

  return (
    <div className="min-h-screen bg-[#F7F6F3] text-[#171717]">
      {/* Top Bar Contract: [Brand title, one line] — [4 nav links] — [1 primary action] */}
      <header className="sticky top-0 z-40 bg-[#F7F6F3]/95 backdrop-blur-sm border-b border-[#E2DFD7]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 h-16 flex items-center justify-between gap-8">
          <a
            href="#inicio"
            className="font-display text-2xl font-semibold tracking-tight text-[#171717] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1B4332]"
          >
            Alvorada Jardins
          </a>

          <nav
            aria-label="Navegação principal"
            className="hidden md:flex items-center gap-8 text-sm font-medium text-[#57534E]"
          >
            <a
              href="#apartamentos"
              className="hover:text-[#171717] hover:underline underline-offset-4 transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              Apartamentos
            </a>
            <a
              href="#plantas"
              className="hover:text-[#171717] hover:underline underline-offset-4 transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              Plantas
            </a>
            <a
              href="#lazer"
              className="hover:text-[#171717] hover:underline underline-offset-4 transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              Lazer
            </a>
            <a
              href="#localizacao"
              className="hover:text-[#171717] hover:underline underline-offset-4 transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              Localização
            </a>
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <a
              href={INTEREST_FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center justify-center gap-2 min-h-[40px] px-5 py-2 text-sm font-medium text-white bg-[#1B4332] hover:bg-[#133124] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332]"
            >
              <span>Tenho Interesse</span>
              <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-md border border-[#E2DFD7] text-[#171717] hover:bg-[#EFECE6] transition-colors duration-150"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden border-t border-[#E2DFD7] bg-[#F7F6F3] px-6 py-4">
            <nav aria-label="Navegação mobile" className="flex flex-col gap-3 text-sm font-medium">
              <a
                href="#apartamentos"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 text-[#171717] border-b border-[#E2DFD7]/60"
              >
                Apartamentos
              </a>
              <a
                href="#plantas"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 text-[#171717] border-b border-[#E2DFD7]/60"
              >
                Plantas
              </a>
              <a
                href="#lazer"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 text-[#171717] border-b border-[#E2DFD7]/60"
              >
                Lazer
              </a>
              <a
                href="#localizacao"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 text-[#171717]"
              >
                Localização
              </a>
              <a
                href={INTEREST_FORM_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 text-sm font-medium text-white bg-[#1B4332] hover:bg-[#133124] rounded-md transition-colors duration-150 whitespace-nowrap"
              >
                <span>Tenho Interesse</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            </nav>
          </div>
        )}
      </header>

      <main>
        {/* Seção 1: Hero Arquitetônico + Faixa de Especificações */}
        <section id="inicio" className="pt-10 pb-16 lg:pt-14 lg:pb-24">
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
              <div className="lg:col-span-5 flex flex-col justify-between py-2">
                <div>
                  <p className="text-xs font-medium text-[#57534E] tracking-wide">
                    Jardins, São Paulo <span aria-hidden="true">·</span> Entrega prevista Outubro de 2027
                  </p>

                  <h1 className="mt-5 font-display text-[clamp(2.5rem,4.3vw,3.75rem)] leading-[1.04] font-semibold tracking-tight text-[#171717] [text-wrap:balance]">
                    Luz natural, silêncio e amplitude em endereço único.
                  </h1>

                  <p className="mt-6 text-base leading-relaxed text-[#44403C] max-w-[46ch]">
                    Residências contemporâneas de 2 e 3 suítes com terraço gourmet nivelado,
                    apenas dois apartamentos por andar e lazer completo na cobertura a poucos
                    minutos do Parque Ibirapuera.
                  </p>
                </div>

                <div className="mt-8 pt-6 border-t border-[#E2DFD7] flex flex-wrap items-center gap-4">
                  <a
                    href={INTEREST_FORM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3 text-sm font-medium text-white bg-[#1B4332] hover:bg-[#133124] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332]"
                  >
                    <span>Tenho Interesse</span>
                    <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </a>

                  <a
                    href="#plantas"
                    className="inline-flex items-center justify-center min-h-[48px] px-5 py-3 text-sm font-medium text-[#171717] hover:text-[#1B4332] border border-[#D6D2C7] hover:border-[#1B4332] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0"
                  >
                    Ver plantas disponíveis
                  </a>
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="relative h-full min-h-[300px] sm:min-h-[400px] lg:min-h-[500px] rounded-xl overflow-hidden border border-[#E2DFD7]">
                  <ResilientImage
                    src="/src/assets/images/hero_facade_tower_1796947286592.jpg"
                    alt="Fachada contemporânea do residencial Alvorada Jardins em rua arborizada no fim da tarde"
                    containerClassName="w-full h-full"
                    className="w-full h-full object-cover"
                    fallbackLabel="Fachada Alvorada Jardins"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 bg-gradient-to-t from-black/80 via-black/40 to-transparent text-white">
                    <p className="text-xs font-medium text-white/85">
                      Alameda Franca, 1420 <span aria-hidden="true">·</span> Torre Única
                    </p>
                    <p className="mt-1 font-display text-xl sm:text-2xl font-medium text-white">
                      Últimas unidades de lançamento disponíveis
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Faixa horizontal completa de especificações (4 colunas abaixo do split) */}
            <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 border-y border-[#E2DFD7] bg-white">
              <div className="p-6 border-b lg:border-b-0 border-r border-[#E2DFD7]">
                <p className="text-xs font-medium text-[#57534E]">Área privativa</p>
                <p className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-[#171717] tabular-nums">
                  84 a 148 m²
                </p>
              </div>
              <div className="p-6 border-b lg:border-b-0 lg:border-r border-[#E2DFD7]">
                <p className="text-xs font-medium text-[#57534E]">Tipologias</p>
                <p className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-[#171717]">
                  2 e 3 Suítes
                </p>
              </div>
              <div className="p-6 border-r border-[#E2DFD7]">
                <p className="text-xs font-medium text-[#57534E]">Garagem coberta</p>
                <p className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-[#171717] tabular-nums">
                  2 a 3 vagas
                </p>
              </div>
              <div className="p-6">
                <p className="text-xs font-medium text-[#57534E]">Valor inicial</p>
                <p className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-[#1B4332] tabular-nums">
                  R$ 1.290.000
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Seção 2: Interiores & Arquitetura (Bento Assimétrico) */}
        <section id="apartamentos" className="py-16 lg:py-24 border-t border-[#E2DFD7] bg-white">
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="max-w-2xl">
                <p className="text-xs font-medium text-[#1B4332]">
                  Arquitetura residencial
                </p>
                <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#171717] [text-wrap:balance]">
                  Materiais naturais e espaços pensados para a rotina real.
                </h2>
              </div>
              <p className="text-sm text-[#57534E] max-w-sm">
                Acabamentos entregues com piso em madeira engenheirada nas áreas íntimas e
                bancadas em pedra natural escovada.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Foto principal: Living & Terraço (col-span-7) */}
              <article className="lg:col-span-7 rounded-xl overflow-hidden border border-[#E2DFD7] bg-[#F7F6F3] flex flex-col">
                <div className="aspect-[4/3] w-full">
                  <ResilientImage
                    src="/src/assets/images/living_room_suite_1796947287401.jpg"
                    alt="Living integrado ao terraço gourmet com vista para copas das árvores"
                    fallbackLabel="Living & Terraço Gourmet"
                  />
                </div>
                <div className="p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h3 className="font-display text-2xl font-semibold text-[#171717]">
                      Living integrado ao terraço verde
                    </h3>
                    <p className="mt-1 text-sm text-[#57534E]">
                      Vão livre de 6,4 metros com esquadrias acústicas piso-teto e ponto gourmet.
                    </p>
                  </div>
                  <span className="text-xs font-medium text-[#1B4332] whitespace-nowrap shrink-0 tabular-nums">
                    Pé-direito 2,85 m
                  </span>
                </div>
              </article>

              {/* Lista editorial numerada (col-span-5) */}
              <div className="lg:col-span-5 rounded-xl border border-[#E2DFD7] bg-[#FAF9F6] p-6 sm:p-8 flex flex-col justify-between">
                <div className="divide-y divide-[#E2DFD7]">
                  {ARCHITECTURAL_HIGHLIGHTS.map((item) => (
                    <div key={item.index} className="py-5 first:pt-0 last:pb-0">
                      <div className="flex items-baseline gap-3">
                        <span className="text-xs font-semibold text-[#1B4332] tabular-nums">
                          {item.index}
                        </span>
                        <h3 className="text-base font-semibold text-[#171717]">
                          {item.title}
                        </h3>
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-[#57534E] pl-7">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Suíte Máster (col-span-5) */}
              <article className="lg:col-span-5 rounded-xl overflow-hidden border border-[#E2DFD7] bg-[#F7F6F3] flex flex-col">
                <div className="aspect-[4/3] w-full">
                  <ResilientImage
                    src="/src/assets/images/master_bedroom_interior_1796947286605.jpg"
                    alt="Suíte máster com painel de carvalho natural e ampla janela para luz da manhã"
                    fallbackLabel="Suíte Máster"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-display text-2xl font-semibold text-[#171717]">
                    Suítes voltadas para o sol da manhã
                  </h3>
                  <p className="mt-1 text-sm text-[#57534E]">
                    Persianas motorizadas com blecaute total e infraestrutura para climatização silenciosa.
                  </p>
                </div>
              </article>

              {/* Bloco de Proposta de Valor & Ação Direta (col-span-7) */}
              <div className="lg:col-span-7 rounded-xl border border-[#E2DFD7] bg-[#1B4332] text-white p-8 sm:p-10 flex flex-col justify-between">
                <div>
                  <p className="text-xs font-medium text-white/75 tracking-wide">
                    Atendimento direto com a incorporadora
                  </p>
                  <h3 className="mt-4 font-display text-3xl sm:text-4xl font-semibold leading-tight text-white [text-wrap:balance]">
                    Receba o book completo de plantas, memorial descritivo e tabela de condições.
                  </h3>
                  <p className="mt-4 text-sm sm:text-base text-white/85 max-w-xl leading-relaxed">
                    Fluxo de pagamento flexível durante a obra com possibilidade de financiamento
                    bancário na entrega das chaves ou uso de FGTS conforme enquadramento.
                  </p>
                </div>

                <div className="mt-8 pt-6 border-t border-white/15 flex flex-wrap items-center justify-between gap-4">
                  <div className="text-xs text-white/80 tabular-nums">
                    Entrada parcelada em até 36x durante a obra
                  </div>
                  <a
                    href={INTEREST_FORM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-2.5 text-sm font-medium text-[#171717] bg-white hover:bg-[#EFECE6] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    <span>Tenho Interesse</span>
                    <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Seção 3: Plantas & Tipologias Interativas */}
        <section id="plantas" className="py-16 lg:py-24 border-t border-[#E2DFD7] bg-[#F7F6F3]">
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div>
                <p className="text-xs font-medium text-[#1B4332]">
                  Plantas & tipologias
                </p>
                <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#171717]">
                  Escolha a metragem ideal para o seu momento
                </h2>
              </div>

              {/* Controle segmentado funcional (botões interativos) */}
              <div
                role="tablist"
                aria-label="Selecionar tipologia de apartamento"
                className="inline-flex flex-wrap items-center gap-1.5 p-1.5 bg-[#EAE6DC] rounded-lg border border-[#DCD7CA]"
              >
                {UNIT_TYPOLOGIES.map((unit) => {
                  const isActive = unit.id === selectedUnit.id;
                  return (
                    <button
                      key={unit.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setSelectedUnitId(unit.id)}
                      className={`min-h-[40px] px-4 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 tabular-nums focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332] ${
                        isActive
                          ? 'bg-white text-[#171717] shadow-xs'
                          : 'text-[#57534E] hover:text-[#171717]'
                      }`}
                    >
                      {unit.tabLabel}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch rounded-xl border border-[#E2DFD7] bg-white p-6 sm:p-10">
              <div className="lg:col-span-6 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#57534E]">
                    <span className="font-medium text-[#1B4332] tabular-nums">{selectedUnit.area}</span>
                    <span aria-hidden="true">·</span>
                    <span>{selectedUnit.suites}</span>
                    <span aria-hidden="true">·</span>
                    <span>{selectedUnit.orientation}</span>
                  </div>

                  <h3 className="mt-3 font-display text-3xl font-semibold text-[#171717]">
                    {selectedUnit.title}
                  </h3>

                  <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#44403C]">
                    {selectedUnit.summary}
                  </p>

                  <ul className="mt-6 space-y-3 border-t border-[#E2DFD7] pt-6">
                    {selectedUnit.environments.map((env) => (
                      <li key={env} className="flex items-start gap-3 text-sm text-[#171717]">
                        <Check
                          className="w-4 h-4 mt-0.5 text-[#1B4332] shrink-0"
                          aria-hidden="true"
                        />
                        <span>{env}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-6 border-t border-[#E2DFD7] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <p className="text-xs text-[#57534E]">{selectedUnit.parking}</p>
                    <p className="mt-0.5 font-display text-2xl font-semibold text-[#171717] tabular-nums">
                      {selectedUnit.priceFrom}
                    </p>
                  </div>

                  <a
                    href={INTEREST_FORM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 text-sm font-medium text-white bg-[#1B4332] hover:bg-[#133124] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332]"
                  >
                    <span>Tenho Interesse</span>
                    <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6 rounded-lg border border-[#E2DFD7] bg-[#FAF9F6] p-5 sm:p-8 flex flex-col items-center justify-center">
                <FloorPlanSchematic unitId={selectedUnit.id} />
              </div>
            </div>
          </div>
        </section>

        {/* Seção 4: Lazer na Cobertura & Localização */}
        <section id="lazer" className="py-16 lg:py-24 border-t border-[#E2DFD7] bg-white">
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
              <div className="lg:col-span-7 relative rounded-xl overflow-hidden border border-[#E2DFD7] min-h-[340px]">
                <ResilientImage
                  src="/src/assets/images/rooftop_pool_lounge_1796947286542.jpg"
                  alt="Piscina com raia na cobertura do edifício Alvorada Jardins ao entardecer"
                  containerClassName="w-full h-full"
                  className="w-full h-full object-cover"
                  fallbackLabel="Lazer na Cobertura"
                />
                <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 bg-gradient-to-t from-black/80 via-black/40 to-transparent text-white">
                  <p className="text-xs font-medium text-white/80">
                    Rooftop no 22º pavimento
                  </p>
                  <p className="mt-1 font-display text-2xl sm:text-3xl font-medium">
                    Piscina aquecida com raia de 25 m e vista livre para a cidade
                  </p>
                </div>
              </div>

              <div id="localizacao" className="lg:col-span-5 flex flex-col justify-between gap-8">
                <div>
                  <p className="text-xs font-medium text-[#1B4332]">
                    Lazer & bem-estar
                  </p>
                  <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#171717]">
                    Áreas comuns planejadas como extensão da casa
                  </h2>
                  <ul className="mt-5 space-y-2.5 text-sm text-[#44403C]">
                    {LEISURE_AMENITIES.map((amenity) => (
                      <li key={amenity} className="flex items-start gap-2.5">
                        <Check
                          className="w-4 h-4 mt-0.5 text-[#1B4332] shrink-0"
                          aria-hidden="true"
                        />
                        <span>{amenity}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-6 border-t border-[#E2DFD7]">
                  <p className="text-xs font-medium text-[#1B4332]">
                    Localização · Alameda Franca, 1420
                  </p>
                  <div className="mt-4 divide-y divide-[#E2DFD7]">
                    {NEIGHBORHOOD_DISTANCES.map((item) => (
                      <div
                        key={item.place}
                        className="py-3 flex items-center justify-between gap-4 text-sm"
                      >
                        <span className="text-[#171717] font-medium">{item.place}</span>
                        <span className="text-[#57534E] whitespace-nowrap tabular-nums">
                          {item.distance}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Seção 5: Conversão Final para o Formulário */}
        <section className="py-16 lg:py-24 border-t border-[#E2DFD7] bg-[#F7F6F3]">
          <div className="max-w-4xl mx-auto px-6 lg:px-10 text-center">
            <p className="text-xs font-medium text-[#1B4332]">
              Cadastro de interesse
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-5xl font-semibold tracking-tight text-[#171717] [text-wrap:balance]">
              Agende uma visita ao decorado ou solicite a tabela atualizada.
            </h2>
            <p className="mt-4 text-base text-[#44403C] max-w-2xl mx-auto leading-relaxed">
              Preencha o formulário rápido de interesse para falar diretamente com um consultor
              especializado e conhecer as condições exclusivas de pré-lançamento.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href={INTEREST_FORM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[52px] px-8 py-3.5 text-base font-medium text-white bg-[#1B4332] hover:bg-[#133124] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332]"
              >
                <span>Tenho Interesse</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Rodapé Silencioso */}
      <footer className="border-t border-[#E2DFD7] bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <p className="font-display text-xl font-semibold text-[#171717]">
              Alvorada Jardins
            </p>
            <p className="mt-1 text-xs text-[#57534E]">
              Alameda Franca, 1420 · Jardins, São Paulo — SP <span aria-hidden="true">·</span> Imagens ilustrativas sujeitas a memorial descritivo.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-[#57534E]">
            <a href="#apartamentos" className="hover:text-[#171717] transition-colors">
              Apartamentos
            </a>
            <a href="#plantas" className="hover:text-[#171717] transition-colors">
              Plantas
            </a>
            <a href="#lazer" className="hover:text-[#171717] transition-colors">
              Lazer
            </a>
            <a
              href={INTEREST_FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#1B4332] hover:underline underline-offset-4"
            >
              Formulário de interesse
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
