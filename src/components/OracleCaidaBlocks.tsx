import React, { useState } from 'react';
import { CheckCircle2, ChevronDown, ChevronUp, Eye, XCircle } from 'lucide-react';
import { FlamingSevenStar } from './FlamingSevenStar';
import {
  CaidaReading,
  EntityCrossingGroup,
  SeventhCaidaAncestry,
  KingdomId,
  classifyEntityInCrossing,
  describeCrossingGroup,
  describeEntityBridge,
  limparTextoDeLeitura,
  quebrarTextoEmParagrafos,
} from '../data/oracle';
import { AncestralEntity } from '../types';

/**
 * Hierarquia visual da leitura: título de bloco sempre destacado e
 * separado do corpo (barra colorida + caixa alta + respiro), texto em
 * parágrafos curtos, fonte legível e contraste forte no fundo escuro.
 * "O QUE FAZER" é o bloco de maior destaque (âmbar, borda grossa,
 * título e texto maiores); "O QUE NÃO FAZER" é vermelho e menor,
 * para nunca se confundir com ele. Só organização: o conteúdo é o
 * mesmo que buildCaidaReading monta.
 */
export const ParagrafosLeitura: React.FC<{ texto: string; className?: string }> = ({
  texto,
  className = 'text-[15px] md:text-base leading-[1.8] text-stone-100',
}) => {
  const paragrafos = quebrarTextoEmParagrafos(texto);
  if (paragrafos.length === 0) return null;
  return (
    <div className="space-y-3">
      {paragrafos.map((paragrafo, i) => (
        <p key={i} className={className}>
          {paragrafo}
        </p>
      ))}
    </div>
  );
};

export const TituloBlocoLeitura: React.FC<{
  titulo: string;
  corTitulo?: string;
  corBarra?: string;
}> = ({ titulo, corTitulo = 'text-amber-300', corBarra = 'bg-amber-500' }) => (
  <h5
    className={`flex items-center gap-2.5 text-[13px] md:text-sm font-extrabold uppercase tracking-[0.16em] ${corTitulo}`}
  >
    <span aria-hidden className={`h-5 w-1.5 shrink-0 rounded-full ${corBarra}`} />
    <span>{titulo}</span>
  </h5>
);

export const SecaoLeitura: React.FC<{
  titulo: string;
  texto: string;
  corTitulo?: string;
  corBarra?: string;
  className?: string;
}> = ({ titulo, texto, corTitulo, corBarra, className }) =>
  texto ? (
    <section className="space-y-2.5">
      <TituloBlocoLeitura titulo={titulo} corTitulo={corTitulo} corBarra={corBarra} />
      <ParagrafosLeitura texto={texto} className={className} />
    </section>
  ) : null;

/**
 * Leitura de uma caída, uma só, direta e completa, nos blocos com
 * títulos próprios do tema que buildCaidaReading monta — os mesmos
 * do texto para WhatsApp/PDF. Jeito/energia da pessoa só na 1ª
 * caída; o Maioral +/− é o eixo de cada caída; "O QUE FAZER" é o
 * bloco de maior destaque. Sem bloco duplicado e sem receita.
 */
export const CaidaReadingBlock: React.FC<{ reading: CaidaReading }> = ({ reading }) => {
  const blocoDestaque = (blocoLeitura: CaidaReading['blocos'][number], i: number) => {
    if (blocoLeitura.destaque === 'fazer') {
      return (
        <section
          key={i}
          className="space-y-3.5 rounded-2xl border-2 border-amber-400/80 bg-gradient-to-br from-amber-950/70 via-black to-red-950/40 p-5 shadow-[0_0_30px_rgba(245,158,11,0.15)] md:p-7"
        >
          <h5 className="flex items-center gap-2.5 text-lg font-extrabold uppercase tracking-[0.14em] text-amber-200 md:text-xl">
            <CheckCircle2 className="h-6 w-6 shrink-0 text-amber-300" aria-hidden />
            <span>O que fazer</span>
          </h5>
          <ParagrafosLeitura
            texto={blocoLeitura.texto}
            className="text-base font-medium leading-[1.8] text-amber-50 md:text-[17px]"
          />
        </section>
      );
    }
    if (blocoLeitura.destaque === 'nao-fazer') {
      return (
        <section
          key={i}
          className="space-y-2.5 rounded-2xl border border-l-4 border-red-600/60 border-l-red-500 bg-red-950/25 p-4 md:p-5"
        >
          <h5 className="flex items-center gap-2 text-sm font-extrabold uppercase tracking-[0.14em] text-red-300 md:text-base">
            <XCircle className="h-5 w-5 shrink-0 text-red-400" aria-hidden />
            <span>{blocoLeitura.titulo}</span>
          </h5>
          <ParagrafosLeitura texto={blocoLeitura.texto} />
        </section>
      );
    }
    if (blocoLeitura.destaque === 'maioral') {
      return (
        <section
          key={i}
          className={`space-y-2.5 rounded-2xl border border-l-4 bg-black/60 p-4 md:p-5 ${
            reading.isPositive
              ? 'border-emerald-800/70 border-l-emerald-500'
              : 'border-red-800/70 border-l-red-500'
          }`}
        >
          <TituloBlocoLeitura
            titulo={blocoLeitura.titulo}
            corTitulo={reading.isPositive ? 'text-emerald-300' : 'text-red-300'}
            corBarra={reading.isPositive ? 'bg-emerald-500' : 'bg-red-500'}
          />
          <ParagrafosLeitura texto={blocoLeitura.texto} />
        </section>
      );
    }
    if (blocoLeitura.destaque === 'visao') {
      const paragrafos = quebrarTextoEmParagrafos(blocoLeitura.texto);
      return (
        <section
          key={i}
          className="space-y-3 rounded-2xl border border-l-4 border-amber-600/60 border-l-amber-400 bg-gradient-to-br from-zinc-950 via-black to-amber-950/30 p-5 shadow-[0_0_24px_rgba(245,158,11,0.1)] md:p-6"
        >
          <h5 className="flex items-center gap-2.5 text-sm font-extrabold uppercase tracking-[0.16em] text-amber-200 md:text-[15px]">
            <Eye className="h-5 w-5 shrink-0 text-amber-400" aria-hidden />
            <span>{blocoLeitura.titulo}</span>
          </h5>
          <div className="space-y-2.5">
            {paragrafos.map((paragrafo, idx) => {
              const isRitmo = /^Ritmo:/i.test(paragrafo);
              return (
                <p
                  key={idx}
                  className={
                    isRitmo
                      ? 'border-t border-amber-500/20 pt-2.5 font-mono text-xs uppercase tracking-[0.08em] text-amber-300 md:text-[13px]'
                      : idx === 0
                        ? 'text-[15.5px] font-medium leading-[1.8] text-stone-50 md:text-[16.5px]'
                        : 'text-[15px] leading-[1.78] text-stone-200 md:text-base'
                  }
                >
                  {paragrafo}
                </p>
              );
            })}
          </div>
        </section>
      );
    }
    if (blocoLeitura.destaque === 'previsao-bom' || blocoLeitura.destaque === 'previsao-ruim') {
      const bom = blocoLeitura.destaque === 'previsao-bom';
      return (
        <section
          key={i}
          className={`space-y-2.5 rounded-2xl border border-l-4 bg-black/60 p-4 md:p-5 ${
            bom ? 'border-zinc-800 border-l-emerald-500/80' : 'border-zinc-800 border-l-red-500/80'
          }`}
        >
          <TituloBlocoLeitura
            titulo={blocoLeitura.titulo}
            corTitulo={bom ? 'text-emerald-300' : 'text-red-300'}
            corBarra={bom ? 'bg-emerald-500' : 'bg-red-500'}
          />
          <ParagrafosLeitura texto={blocoLeitura.texto} />
        </section>
      );
    }
    if (blocoLeitura.destaque === 'trabalho') {
      return (
        <section
          key={i}
          className="space-y-2.5 rounded-2xl border border-amber-700/50 bg-amber-950/20 p-4 md:p-5"
        >
          <TituloBlocoLeitura titulo={blocoLeitura.titulo} />
          <ParagrafosLeitura
            texto={blocoLeitura.texto}
            className="text-[15px] leading-[1.8] text-amber-50/95 md:text-base"
          />
        </section>
      );
    }
    if (blocoLeitura.destaque === 'fundamento') {
      return (
        <div key={i} className="border-t border-zinc-800 pt-6">
          <SecaoLeitura
            titulo={blocoLeitura.titulo}
            texto={blocoLeitura.texto}
            corTitulo="text-purple-300"
            corBarra="bg-purple-500"
            className="text-[15px] leading-[1.8] text-stone-200 md:text-base"
          />
        </div>
      );
    }
    return <SecaoLeitura key={i} titulo={blocoLeitura.titulo} texto={blocoLeitura.texto} />;
  };

  return (
    <div className="space-y-7 rounded-2xl border border-zinc-800/80 bg-zinc-900/40 p-5 md:p-7">
      <div className="space-y-1.5 border-b-2 border-amber-800/50 pb-4">
        <h4 className="text-sm md:text-base font-extrabold uppercase tracking-[0.2em] text-amber-300">
          Leitura desta caída
        </h4>
        <p className="text-[13px] md:text-sm leading-relaxed text-stone-300">
          {reading.originName} → {reading.directionName} · {reading.maioralLabel} ·{' '}
          {reading.coinLabel}
        </p>
      </div>

      {reading.blocos.map((blocoLeitura, i) => blocoDestaque(blocoLeitura, i))}

      {reading.perguntasClassicas?.length ? (
        <div className="space-y-5 border-t border-zinc-800 pt-6">
          <h5 className="text-sm font-extrabold uppercase tracking-[0.14em] text-amber-300">Perguntas clássicas desta caída — respostas do jogo</h5>
          {reading.perguntasClassicas.map((q, i) => (
            <SecaoLeitura key={q.pergunta} titulo={`${i + 1}. ${q.pergunta}`} texto={q.resposta} />
          ))}
        </div>
      ) : null}
    </div>
  );
};

export interface PossibleEntitiesBlockProps {
  title: string;
  subtitle?: string;
  exus: AncestralEntity[];
  pombagiras: AncestralEntity[];
  /** Cruzamento de onde os Exus vêm (na 7ª caída pode ser o 1º jogo). */
  exuPrimaryKey: KingdomId;
  exuCrossedKey: KingdomId;
  /** Cruzamento de onde as Pombagiras vêm (na 7ª caída pode ser o 2º jogo). */
  pombagiraPrimaryKey: KingdomId;
  pombagiraCrossedKey: KingdomId;
  exuGroupTitle?: string;
  pombagiraGroupTitle?: string;
  chosenName?: string | null;
  onChoose?: (ent: AncestralEntity) => void;
  chooseLabel?: string;
  chosenLabel?: string;
  hideExus?: boolean;
  hidePombagiras?: boolean;
}

/**
 * Entidades possíveis do cruzamento pela regra antiga: ponte direta,
 * quem nasce no reino de origem, quem nasce no reino de direção e
 * quem é ligado a um dos dois pelo fundamento secundário — cada
 * entidade com o rótulo de onde vem, agrupada por esse fundamento.
 * Busca simples por nome para achar a entidade na lista. Nenhuma
 * entidade sem ligação com o cruzamento entra; grupo vazio mostra a
 * ausência, não inventa nome.
 */
export const PossibleEntitiesBlock: React.FC<PossibleEntitiesBlockProps> = ({
  title,
  subtitle,
  exus,
  pombagiras,
  exuPrimaryKey,
  exuCrossedKey,
  pombagiraPrimaryKey,
  pombagiraCrossedKey,
  exuGroupTitle = 'Exus possíveis',
  pombagiraGroupTitle = 'Pombagiras possíveis',
  chosenName,
  onChoose,
  chooseLabel = 'Escolher nesta caída',
  chosenLabel = 'Escolhido nesta caída',
  hideExus = false,
  hidePombagiras = false,
}) => {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [busca, setBusca] = useState('');
  const semAcento = (t: string) =>
    t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const termoBusca = semAcento(busca.trim());
  const filtrar = (itens: AncestralEntity[]) =>
    termoBusca ? itens.filter((ent) => semAcento(ent.name).includes(termoBusca)) : itens;

  const ORDEM_GRUPOS: EntityCrossingGroup[] = [
    'ponte-direta',
    'do-reino-origem',
    'do-reino-direcao',
    'ligada-secundario',
  ];

  const grupo = (
    titulo: string,
    itensTodos: AncestralEntity[],
    primaryKey: KingdomId,
    crossedKey: KingdomId,
    tipo: 'exu' | 'pombagira'
  ) => {
    const itens = filtrar(itensTodos);
    const subgrupos = ORDEM_GRUPOS.map((g) => ({
      grupo: g,
      titulo: describeCrossingGroup(g, primaryKey, crossedKey),
      subItens: itens.filter(
        (ent) => classifyEntityInCrossing(ent, primaryKey, crossedKey) === g
      ),
    })).filter((sg) => sg.subItens.length > 0);

    return (
    <div className="space-y-4">
      <div
        className={`flex flex-wrap items-center justify-between gap-2 border-b-2 pb-2.5 ${
          tipo === 'exu' ? 'border-red-900/60' : 'border-purple-900/60'
        }`}
      >
        <h5
          className={`text-sm md:text-base font-extrabold uppercase tracking-[0.14em] ${
            tipo === 'exu' ? 'text-red-300' : 'text-purple-300'
          }`}
        >
          {titulo} ({itensTodos.length})
        </h5>
        <span
          className={`text-[11px] px-2.5 py-1 rounded border font-mono font-bold ${
            tipo === 'exu'
              ? 'bg-red-950 text-red-300 border-red-800/60'
              : 'bg-purple-950 text-purple-200 border-purple-800/60'
          }`}
        >
          {termoBusca
            ? `${itens.length} de ${itensTodos.length} na busca`
            : `${itensTodos.length} ${itensTodos.length === 1 ? 'possível' : 'possíveis'}`}
        </span>
      </div>

      {itensTodos.length === 0 ? (
        <p className="text-sm text-stone-300 italic leading-[1.75]">
          {tipo === 'exu' ? 'Nenhum Exu' : 'Nenhuma Pombagira'} com ligação neste cruzamento.
          Não entra nome de fora: quem responde aqui sai só das possibilidades deste cruzamento.
        </p>
      ) : itens.length === 0 ? (
        <p className="text-sm text-stone-300 italic leading-[1.75]">
          Nenhum nome com “{busca.trim()}” {tipo === 'exu' ? 'entre os Exus' : 'entre as Pombagiras'} possíveis deste cruzamento.
        </p>
      ) : (
        subgrupos.map((sg) => (
          <div key={sg.grupo} className="space-y-3">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-stone-300">
              {sg.titulo} · {sg.subItens.length}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {sg.subItens.map((ent) => {
            const isExpanded = expandedId === ent.id;
            const isChosen = !!chosenName && chosenName === ent.name;
            return (
              <div
                key={ent.id}
                className={`bg-black/90 rounded-2xl border transition-all duration-200 overflow-hidden ${
                  isChosen
                    ? 'border-amber-500 ring-1 ring-amber-500/50 shadow-xl'
                    : tipo === 'exu'
                      ? 'border-red-950 hover:border-red-700/60'
                      : 'border-purple-950 hover:border-purple-700/60'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setExpandedId(isExpanded ? null : ent.id)}
                  className="w-full text-left p-4 md:p-5 space-y-2 cursor-pointer"
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="flex items-center gap-2 min-w-0">
                      <span
                        className={`w-2.5 h-2.5 rounded-full shrink-0 ${
                          tipo === 'exu' ? 'bg-red-500' : 'bg-purple-500'
                        }`}
                      />
                      <span className="text-base md:text-lg font-serif font-bold text-stone-50 leading-tight">
                        {ent.name}
                      </span>
                    </span>
                    {isChosen && (
                      <span className="text-[9px] font-mono font-bold uppercase px-2 py-0.5 rounded shrink-0 bg-amber-500 text-slate-950">
                        {chosenLabel}
                      </span>
                    )}
                  </div>
                  <p className="text-[13px] md:text-sm text-amber-200/90 font-serif italic leading-relaxed">{ent.meaning}</p>
                  <div className="flex items-center justify-between gap-2 pt-2 border-t border-zinc-900 text-[11px] md:text-xs font-mono">
                    <span className="text-stone-400">
                      {describeEntityBridge(ent, primaryKey, crossedKey)}
                    </span>
                    <span className="text-amber-400 font-semibold flex items-center gap-0.5">
                      {isExpanded ? 'Recolher' : 'Ver fundamento'}
                      {isExpanded ? (
                        <ChevronUp className="w-3 h-3" />
                      ) : (
                        <ChevronDown className="w-3 h-3" />
                      )}
                    </span>
                  </div>
                </button>

                {isExpanded && (
                  <div className="px-4 md:px-5 pb-5 pt-3 border-t border-zinc-900 bg-zinc-950/70 space-y-4">
                    <ParagrafosLeitura
                      texto={limparTextoDeLeitura(ent.description)}
                      className="text-sm md:text-[15px] leading-[1.75] text-stone-100"
                    />
                    {(ent.personalityArchetype || ent.ancestralRootRole || ent.oracleVoice) && (
                      <div className="space-y-3.5 bg-zinc-900/70 p-4 rounded-xl border border-amber-900/30">
                        {ent.personalityArchetype && (
                          <div>
                            <strong className="text-[11px] text-amber-300 font-extrabold uppercase tracking-[0.14em] block mb-1.5">
                              Jeito de cabeça
                            </strong>
                            <ParagrafosLeitura
                              texto={limparTextoDeLeitura(ent.personalityArchetype)}
                              className="text-sm leading-[1.7] text-stone-100"
                            />
                          </div>
                        )}
                        {ent.ancestralRootRole && (
                          <div>
                            <strong className="text-[11px] text-purple-300 font-extrabold uppercase tracking-[0.14em] block mb-1.5">
                              Atuação na raiz ancestral
                            </strong>
                            <ParagrafosLeitura
                              texto={limparTextoDeLeitura(ent.ancestralRootRole)}
                              className="text-sm leading-[1.7] text-stone-100"
                            />
                          </div>
                        )}
                        {ent.oracleVoice && (
                          <div className="pt-1 border-t border-zinc-800">
                            <strong className="text-[11px] text-red-300 font-extrabold uppercase tracking-[0.14em] block mb-1.5">
                              Voz no oráculo
                            </strong>
                            <p className="text-[15px] leading-[1.7] text-amber-100 font-serif italic">
                              “{limparTextoDeLeitura(ent.oracleVoice)}”
                            </p>
                          </div>
                        )}
                      </div>
                    )}
                    {onChoose && (
                      <div className="pt-1 flex justify-end">
                        <button
                          type="button"
                          onClick={() => onChoose(ent)}
                          className={`px-3 py-1.5 rounded-xl font-bold text-xs flex items-center gap-1.5 transition-all cursor-pointer ${
                            isChosen
                              ? 'bg-amber-500 text-slate-950 shadow-md'
                              : 'bg-zinc-900 hover:bg-zinc-800 text-amber-300 border border-amber-500/40'
                          }`}
                        >
                          <FlamingSevenStar size={14} showBorder={false} />
                          <span>{isChosen ? chosenLabel : chooseLabel}</span>
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
          </div>
        ))
      )}
    </div>
    );
  };

  return (
    <div className="bg-zinc-950/80 p-5 md:p-7 rounded-3xl border border-zinc-800 shadow-2xl space-y-7">
      <div className="border-b-2 border-amber-800/50 pb-4 space-y-3">
        <div className="flex items-center gap-2.5">
          <FlamingSevenStar size={22} showBorder={false} />
          <h4 className="text-lg md:text-[22px] font-serif font-bold leading-snug text-amber-300">{title}</h4>
        </div>
        {subtitle && (
          <ParagrafosLeitura
            texto={subtitle}
            className="text-sm md:text-[15px] leading-[1.75] text-stone-300"
          />
        )}
        <input
          type="search"
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
          placeholder="Buscar entidade pelo nome…"
          aria-label="Buscar entidade pelo nome"
          className="w-full max-w-sm bg-zinc-900 border border-zinc-800 rounded-xl px-3.5 py-2 text-sm text-stone-100 placeholder:text-stone-500 focus:border-amber-500 outline-none"
        />
      </div>
      {!hideExus && grupo(exuGroupTitle, exus, exuPrimaryKey, exuCrossedKey, 'exu')}
      {!hidePombagiras && grupo(pombagiraGroupTitle, pombagiras, pombagiraPrimaryKey, pombagiraCrossedKey, 'pombagira')}
    </div>
  );
};

/**
 * Revelação da 7ª caída: linhagem/ancestralidade sem cravar quem são
 * os ancestrais. Mostra raiz, herança e padrão de família, o que a
 * linhagem cobra e o que sustenta, as pontes mais próximas do
 * cruzamento como possibilidades a confirmar jogando (1º jogo confirma
 * quem é o Exu, 2º jogo confirma quem é a Pombagira; só a escolha
 * manual do Tata aparece como confirmada) e, no final da caída, a
 * seção "O que os ancestrais querem dizer", com a resposta direta dos
 * mortos/ancestrais/entidades pelos recados das pontes mais próximas.
 * A lista completa de possibilidades é o PossibleEntitiesBlock acima.
 */
export const SeventhCaidaAncestryBlock: React.FC<{ ancestry: SeventhCaidaAncestry }> = ({
  ancestry,
}) => {
  const secaoLinhagem = (
    titulo: string,
    texto: string,
    cor = 'text-amber-300',
    barra = 'bg-amber-500'
  ) => <SecaoLeitura titulo={titulo} texto={texto} corTitulo={cor} corBarra={barra} />;

  const cartaoProximo = (
    entity: AncestralEntity | null,
    tipo: 'exu' | 'pombagira',
    confirmed: boolean
  ) => {
    if (!entity) return null;
    const meaning = limparTextoDeLeitura(entity.meaning).replace(/\.+$/, '');
    const description = limparTextoDeLeitura(entity.description);
    const personality = entity.personalityArchetype
      ? limparTextoDeLeitura(entity.personalityArchetype)
      : '';
    const rootRole = entity.ancestralRootRole
      ? limparTextoDeLeitura(entity.ancestralRootRole)
      : '';
    const rotulo = confirmed
      ? tipo === 'exu'
        ? 'Exu confirmado pelo Tata'
        : 'Pombagira confirmada pelo Tata'
      : tipo === 'exu'
        ? 'Exu mais próximo do cruzamento'
        : 'Pombagira mais próxima do cruzamento';
    const selo = confirmed
      ? 'Confirmado pelo Tata'
      : ancestry.fromExtraCaidas
        ? tipo === 'exu'
          ? 'Sugerido · confirmar na 8ª caída'
          : 'Sugerido · confirmar na 9ª caída'
        : tipo === 'exu'
          ? 'A confirmar no 1º jogo'
          : 'A confirmar no 2º jogo';
    return (
      <div
        className={`bg-black/90 p-5 md:p-7 rounded-2xl border space-y-4 shadow-2xl transition-all ${
          tipo === 'exu'
            ? 'border-red-800/70 hover:border-red-600/80'
            : 'border-purple-800/70 hover:border-purple-600/80'
        }`}
      >
        <div
          className={`flex items-center justify-between gap-2 border-b pb-2.5 ${
            tipo === 'exu' ? 'border-red-900/40' : 'border-purple-900/40'
          }`}
        >
          <span
            className={`text-xs md:text-[13px] uppercase font-extrabold tracking-[0.14em] ${
              tipo === 'exu' ? 'text-red-400' : 'text-purple-400'
            }`}
          >
            {rotulo}
          </span>
          <span
            className={`text-[10px] font-mono font-bold uppercase px-2.5 py-0.5 rounded border shrink-0 ${
              tipo === 'exu'
                ? 'bg-red-950 text-red-200 border-red-700'
                : 'bg-purple-950 text-purple-200 border-purple-700'
            }`}
          >
            {selo}
          </span>
        </div>
        <h5 className="text-[26px] md:text-[32px] font-serif text-amber-300 font-bold tracking-wide leading-tight drop-shadow-md">
          {entity.name}
        </h5>
        {meaning && (
          <p
            className={`text-[15px] md:text-base text-amber-100/95 font-serif italic border-l-[3px] pl-3.5 my-1.5 font-medium leading-relaxed ${
              tipo === 'exu' ? 'border-red-600/60' : 'border-purple-600/60'
            }`}
          >
            {meaning}
          </p>
        )}
        {description && <ParagrafosLeitura texto={description} />}
        {(personality || rootRole) && (
          <div
            className={`p-4 rounded-xl border space-y-3.5 ${
              tipo === 'exu'
                ? 'bg-red-950/20 border-red-900/40'
                : 'bg-purple-950/20 border-purple-900/40'
            }`}
          >
            {personality && (
              <div>
                <strong className="text-[11px] text-amber-300 font-extrabold uppercase tracking-[0.14em] block mb-1.5">
                  Jeito de cabeça {confirmed ? 'desta entidade confirmada' : 'desta possibilidade'}
                </strong>
                <ParagrafosLeitura
                  texto={personality}
                  className="text-sm md:text-[15px] leading-[1.7] text-stone-100"
                />
              </div>
            )}
            {rootRole && (
              <div>
                <strong
                  className={`text-[11px] font-extrabold uppercase tracking-[0.14em] block mb-1.5 ${
                    tipo === 'exu' ? 'text-red-300' : 'text-purple-300'
                  }`}
                >
                  Atuação na raiz {confirmed ? 'desta entidade confirmada' : 'desta possibilidade'}
                </strong>
                <ParagrafosLeitura
                  texto={rootRole}
                  className="text-sm md:text-[15px] leading-[1.7] text-stone-100"
                />
              </div>
            )}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="bg-gradient-to-r from-red-950/60 via-black to-amber-950/50 p-6 md:p-9 rounded-3xl border border-amber-500/60 space-y-8 shadow-2xl">
      <div className="flex items-center justify-between gap-3 border-b-2 border-amber-700/60 pb-5">
        <div className="flex items-center gap-3">
          <FlamingSevenStar size={28} showBorder={false} className="animate-pulse shrink-0" />
          <div>
            <h4 className="text-2xl md:text-3xl font-serif font-bold text-amber-300 tracking-wide leading-tight">
              Linhagem e Ancestralidade da 7ª Caída
            </h4>
            <p className="text-sm md:text-[15px] leading-relaxed text-stone-200">
              {ancestry.fromExtraCaidas
                ? `Cruzamento da 7ª: ${ancestry.crossingLabel} · 8ª Caída (Exu Ancestral): ${ancestry.exuCrossingLabel} · 9ª Caída (Pombagira Ancestral): ${ancestry.pombagiraCrossingLabel}`
                : `Cruzamento ${ancestry.crossingLabel} · 1º jogo (Exu): ${ancestry.exuCrossingLabel} · 2º jogo (Pombagira): ${ancestry.pombagiraCrossingLabel}`}
            </p>
          </div>
        </div>
        <span className="text-xs uppercase font-mono px-3.5 py-1.5 rounded-lg bg-amber-950 text-amber-200 border border-amber-700 font-bold tracking-wider shrink-0">
          7ª CAÍDA • LINHAGEM
        </span>
      </div>

      <ParagrafosLeitura
        texto={ancestry.confirmacao}
        className="text-[15px] md:text-base font-medium leading-[1.8] text-stone-50"
      />

      {/* FINAL DA 7ª CAÍDA: a resposta dos ancestrais */}
      <div className="border-t-2 border-amber-700/60 pt-7 space-y-6">
        <div className="space-y-3">
          <h4 className="text-2xl md:text-3xl font-serif font-bold uppercase tracking-wide text-amber-200 leading-tight">
            {ancestry.oQueAncestraisQueremDizer.titulo}
          </h4>
        </div>
        <div className="space-y-4">
          {ancestry.oQueAncestraisQueremDizer.recados.map((recado) => (
            <figure
              key={`${recado.entity.id}-${recado.rotulo}`}
              className={`rounded-2xl border bg-black/90 p-5 md:p-6 space-y-3.5 ${
                recado.entity.type === 'exu' ? 'border-red-800/60' : 'border-purple-800/60'
              }`}
            >
              <figcaption
                className={`text-xs md:text-[13px] font-extrabold uppercase tracking-[0.12em] leading-relaxed ${
                  recado.entity.type === 'exu' ? 'text-red-300' : 'text-purple-300'
                }`}
              >
                {recado.rotulo} — {recado.entity.name} · {recado.ponte}
              </figcaption>
              <blockquote className="space-y-3">
                {quebrarTextoEmParagrafos(recado.recado).map((paragrafo, i) => (
                  <p
                    key={i}
                    className="text-lg md:text-xl font-serif italic text-amber-50 leading-[1.7]"
                  >
                    “{paragrafo}”
                  </p>
                ))}
              </blockquote>
            </figure>
          ))}
        </div>
      </div>
    </div>
  );
};
