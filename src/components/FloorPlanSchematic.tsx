import type { UnitTypology } from '../data/apartments';

interface FloorPlanSchematicProps {
  unitId: UnitTypology['id'];
}

export function FloorPlanSchematic({ unitId }: FloorPlanSchematicProps) {
  if (unitId === '2-suites') {
    return (
      <svg
        viewBox="0 0 460 300"
        className="w-full h-auto text-[#171717]"
        role="img"
        aria-label="Planta esquemática do apartamento de 2 suítes com 84 m²"
      >
        <rect x="20" y="20" width="420" height="260" fill="#FAF9F6" stroke="#171717" strokeWidth="2" />
        {/* Terraço Gourmet */}
        <rect x="20" y="20" width="240" height="68" fill="#EFECE4" stroke="#171717" strokeWidth="1.2" />
        <text x="140" y="58" textAnchor="middle" className="text-[11px] fill-[#1B4332] font-medium">
          TERRAÇO GOURMET · 14 m²
        </text>
        {/* Living + Jantar */}
        <rect x="20" y="88" width="240" height="122" fill="#FFFFFF" stroke="#171717" strokeWidth="1.2" />
        <text x="140" y="148" textAnchor="middle" className="text-[12px] fill-[#171717] font-medium">
          LIVING INTEGRADO
        </text>
        <text x="140" y="165" textAnchor="middle" className="text-[10px] fill-[#57534E]">
          Estar · Jantar · Pé-direito 2,85 m
        </text>
        {/* Cozinha + Serviço */}
        <rect x="20" y="210" width="160" height="70" fill="#F5F3EE" stroke="#171717" strokeWidth="1.2" />
        <text x="100" y="248" textAnchor="middle" className="text-[11px] fill-[#171717] font-medium">
          COZINHA & SERVIÇO
        </text>
        {/* Lavabo */}
        <rect x="180" y="210" width="80" height="70" fill="#FAF9F6" stroke="#171717" strokeWidth="1.2" />
        <text x="220" y="248" textAnchor="middle" className="text-[10px] fill-[#57534E]">
          LAVABO
        </text>
        {/* Suíte 2 */}
        <rect x="260" y="20" width="180" height="120" fill="#FFFFFF" stroke="#171717" strokeWidth="1.2" />
        <text x="350" y="78" textAnchor="middle" className="text-[11px] fill-[#171717] font-medium">
          SUÍTE 02
        </text>
        <text x="350" y="95" textAnchor="middle" className="text-[10px] fill-[#57534E]">
          Banho privativo
        </text>
        {/* Suíte Master */}
        <rect x="260" y="140" width="180" height="140" fill="#FFFFFF" stroke="#171717" strokeWidth="1.2" />
        <text x="350" y="205" textAnchor="middle" className="text-[11px] fill-[#171717] font-medium">
          SUÍTE MÁSTER
        </text>
        <text x="350" y="222" textAnchor="middle" className="text-[10px] fill-[#57534E]">
          Closet + Banho natural
        </text>
        {/* Cotas */}
        <line x1="20" y1="292" x2="440" y2="292" stroke="#A8A29E" strokeWidth="1" />
        <text x="230" y="299" textAnchor="middle" className="text-[9px] fill-[#57534E]">
          84 m² PRIVATIVOS · ESCALA ILUSTRATIVA
        </text>
      </svg>
    );
  }

  if (unitId === '3-suites') {
    return (
      <svg
        viewBox="0 0 460 300"
        className="w-full h-auto text-[#171717]"
        role="img"
        aria-label="Planta esquemática do apartamento de 3 suítes com 118 m²"
      >
        <rect x="20" y="20" width="420" height="260" fill="#FAF9F6" stroke="#171717" strokeWidth="2" />
        {/* Terraço */}
        <rect x="20" y="20" width="275" height="66" fill="#EFECE4" stroke="#171717" strokeWidth="1.2" />
        <text x="157" y="57" textAnchor="middle" className="text-[11px] fill-[#1B4332] font-medium">
          TERRAÇO GOURMET · 18 m²
        </text>
        {/* Living + Ilha */}
        <rect x="20" y="86" width="210" height="124" fill="#FFFFFF" stroke="#171717" strokeWidth="1.2" />
        <text x="125" y="145" textAnchor="middle" className="text-[12px] fill-[#171717] font-medium">
          LIVING + JANTAR
        </text>
        <text x="125" y="162" textAnchor="middle" className="text-[10px] fill-[#57534E]">
          Hall privativo integrado
        </text>
        {/* Cozinha em Ilha */}
        <rect x="20" y="210" width="150" height="70" fill="#F5F3EE" stroke="#171717" strokeWidth="1.2" />
        <text x="95" y="248" textAnchor="middle" className="text-[10px] fill-[#171717] font-medium">
          COZINHA EM ILHA
        </text>
        {/* Escritório / Lavabo */}
        <rect x="170" y="210" width="125" height="70" fill="#FAF9F6" stroke="#171717" strokeWidth="1.2" />
        <text x="232" y="248" textAnchor="middle" className="text-[10px] fill-[#57534E]">
          HOME OFFICE & LAVABO
        </text>
        {/* Suíte 03 */}
        <rect x="230" y="86" width="65" height="124" fill="#FFFFFF" stroke="#171717" strokeWidth="1.2" />
        <text x="262" y="148" textAnchor="middle" className="text-[10px] fill-[#171717] font-medium">
          SUÍTE 03
        </text>
        {/* Suíte 02 */}
        <rect x="295" y="20" width="145" height="120" fill="#FFFFFF" stroke="#171717" strokeWidth="1.2" />
        <text x="367" y="83" textAnchor="middle" className="text-[11px] fill-[#171717] font-medium">
          SUÍTE 02
        </text>
        {/* Suíte Máster */}
        <rect x="295" y="140" width="145" height="140" fill="#FFFFFF" stroke="#171717" strokeWidth="1.2" />
        <text x="367" y="205" textAnchor="middle" className="text-[11px] fill-[#171717] font-medium">
          SUÍTE MÁSTER
        </text>
        <text x="367" y="222" textAnchor="middle" className="text-[10px] fill-[#57534E]">
          Cuba dupla + Closet
        </text>
        <line x1="20" y1="292" x2="440" y2="292" stroke="#A8A29E" strokeWidth="1" />
        <text x="230" y="299" textAnchor="middle" className="text-[9px] fill-[#57534E]">
          118 m² PRIVATIVOS · ESCALA ILUSTRATIVA
        </text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 460 300"
      className="w-full h-auto text-[#171717]"
      role="img"
      aria-label="Planta esquemática da cobertura duplex de 148 m²"
    >
      {/* Pavimento Inferior */}
      <rect x="20" y="26" width="200" height="248" fill="#FAF9F6" stroke="#171717" strokeWidth="1.8" />
      <text x="120" y="18" textAnchor="middle" className="text-[10px] fill-[#57534E] font-medium">
        PAVIMENTO INFERIOR
      </text>
      <rect x="20" y="26" width="200" height="90" fill="#FFFFFF" stroke="#171717" strokeWidth="1.2" />
      <text x="120" y="75" textAnchor="middle" className="text-[11px] fill-[#171717] font-medium">
        SUÍTE MÁSTER + CLOSET
      </text>
      <rect x="20" y="116" width="100" height="95" fill="#FFFFFF" stroke="#171717" strokeWidth="1.2" />
      <text x="70" y="167" textAnchor="middle" className="text-[10px] fill-[#171717] font-medium">
        SUÍTE 02
      </text>
      <rect x="120" y="116" width="100" height="95" fill="#FFFFFF" stroke="#171717" strokeWidth="1.2" />
      <text x="170" y="167" textAnchor="middle" className="text-[10px] fill-[#171717] font-medium">
        SUÍTE 03
      </text>
      <rect x="20" y="211" width="200" height="63" fill="#F5F3EE" stroke="#171717" strokeWidth="1.2" />
      <text x="120" y="246" textAnchor="middle" className="text-[10px] fill-[#57534E]">
        HALL ÍNTIMO & ESCADA ESCULTURAL
      </text>

      {/* Pavimento Superior */}
      <rect x="240" y="26" width="200" height="248" fill="#FAF9F6" stroke="#171717" strokeWidth="1.8" />
      <text x="340" y="18" textAnchor="middle" className="text-[10px] fill-[#1B4332] font-medium">
        PAVIMENTO SUPERIOR
      </text>
      <rect x="240" y="26" width="200" height="106" fill="#EFECE4" stroke="#171717" strokeWidth="1.2" />
      <text x="340" y="74" textAnchor="middle" className="text-[11px] fill-[#1B4332] font-medium">
        SOLARIUM & DECK SPA
      </text>
      <text x="340" y="91" textAnchor="middle" className="text-[10px] fill-[#57534E]">
        Terraço descoberto privativo
      </text>
      <rect x="240" y="132" width="200" height="90" fill="#FFFFFF" stroke="#171717" strokeWidth="1.2" />
      <text x="340" y="180" textAnchor="middle" className="text-[11px] fill-[#171717] font-medium">
        SALÃO GOURMET PANORÂMICO
      </text>
      <rect x="240" y="222" width="200" height="52" fill="#F5F3EE" stroke="#171717" strokeWidth="1.2" />
      <text x="340" y="252" textAnchor="middle" className="text-[10px] fill-[#57534E]">
        COZINHA & LAVABO SOCIAL
      </text>

      <line x1="20" y1="288" x2="440" y2="288" stroke="#A8A29E" strokeWidth="1" />
      <text x="230" y="296" textAnchor="middle" className="text-[9px] fill-[#57534E]">
        148 m² PRIVATIVOS · COBERTURA DUPLEX
      </text>
    </svg>
  );
}
