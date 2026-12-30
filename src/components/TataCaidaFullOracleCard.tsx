import React from 'react';
import { Edit3, RotateCw } from 'lucide-react';
import { FlamingSevenStar } from './FlamingSevenStar';
import {
  oracleKingdoms,
  caidasDefinitions,
  CastResult,
  getEntitiesForCast,
  isCoinSpiritual,
  isAllCowriesClosed,
  getOriginKingdom,
  buildCaidaReading,
  RootGuardiansResolution,
  buildSeventhCaidaAncestry,
} from '../data/oracle';
import { CaidaReadingBlock, PossibleEntitiesBlock, SeventhCaidaAncestryBlock } from './OracleCaidaBlocks';
import { entities as allCatalogEntities } from '../data/entities';
import { AncestralEntity } from '../types';

export interface TataCaidaFullOracleCardProps {
  cast: CastResult;
  stepNumber: number;
  chosenEntityName?: string;
  customAncestralExu?: string;
  customAncestralPombagira?: string;
  onSelectGuardian?: (entityName: string, entity?: AncestralEntity) => void;
  onUpdateAncestralExu?: (name: string) => void;
  onUpdateAncestralPombagira?: (name: string) => void;
  step7ExuEntities?: AncestralEntity[];
  step7PombagiraEntities?: AncestralEntity[];
  step7ExuCrossingLabel?: string;
  step7PombagiraCrossingLabel?: string;
  step7ExuPrimaryKingdomKey?: string;
  step7ExuDirectionKingdomKey?: string;
  step7PombagiraPrimaryKingdomKey?: string;
  step7PombagiraDirectionKingdomKey?: string;
  step7ExuSuggestedName?: string;
  step7PombagiraSuggestedName?: string;
  /** Fonte única da raiz (dois jogos): revelação lê daqui. */
  rootGuardians?: RootGuardiansResolution;
  chosenEntityFreeEdit?: boolean;
  customAncestralExuFreeEdit?: boolean;
  customAncestralPombagiraFreeEdit?: boolean;
  /** Motivo/pergunta da pessoa: liga a resposta final dos ancestrais à pergunta. */
  consultationQuestion?: string;
}

export const TataCaidaFullOracleCard: React.FC<TataCaidaFullOracleCardProps> = ({
  cast,
  stepNumber,
  chosenEntityName,
  customAncestralExu,
  customAncestralPombagira,
  onSelectGuardian,
  onUpdateAncestralExu,
  onUpdateAncestralPombagira,
  step7ExuEntities,
  step7PombagiraEntities,
  step7ExuCrossingLabel,
  step7PombagiraCrossingLabel,
  step7ExuPrimaryKingdomKey,
  step7ExuDirectionKingdomKey,
  step7PombagiraPrimaryKingdomKey,
  step7PombagiraDirectionKingdomKey,
  step7ExuSuggestedName,
  step7PombagiraSuggestedName,
  rootGuardians,
  chosenEntityFreeEdit,
  customAncestralExuFreeEdit,
  customAncestralPombagiraFreeEdit,
  consultationQuestion,
}) => {

  const idx = Math.max(0, Math.min(6, stepNumber - 1));
  const definition = caidasDefinitions[idx] || caidasDefinitions[0];
  const rulingKingdom = getOriginKingdom(cast);
  const directionKingdom = oracleKingdoms[cast.tridentDirection] || oracleKingdoms[1];
  const normalizedCast: CastResult = {
    ...cast,
    fallNumber: definition.id,
  };
  const entityResult = getEntitiesForCast(normalizedCast);
  const isStep7 = definition.id === 7;
  const isPositive = cast.maioral === 'positive';
  const isSpiritual = isCoinSpiritual(cast.coin);
  const allCowriesClosed = isAllCowriesClosed(cast);

  // Nome customizado só vale dentro das possibilidades do jogo
  // (regra antiga) ou como edição livre explicitamente marcada;
  // nome velho fora das possibilidades cai para o sugerido. Na 7ª,
  // quem manda é a fonte única da
  // raiz (dois jogos), recebida pronta do TataConsultationStudio.
  const resolveAncestralEntity = (
    customName: string | undefined,
    freeEdit: boolean | undefined,
    fallback: AncestralEntity | null,
    bridgePool: AncestralEntity[],
    defaultType: 'exu' | 'pombagira'
  ): AncestralEntity | null => {
    const trimmed = customName?.trim();
    if (!trimmed) return fallback;
    const inBridge = bridgePool.find(
      (e) => e.name.toLowerCase() === trimmed.toLowerCase()
    );
    if (inBridge) return inBridge;
    if (!freeEdit) return fallback;
    const matched = allCatalogEntities.find(
      (e) => e.name.toLowerCase() === trimmed.toLowerCase()
    );
    if (matched) return matched;
    return {
      id: `custom-${defaultType}-${trimmed.toLowerCase().replace(/\s+/g, '-')}`,
      name: trimmed,
      type: defaultType,
      primaryKingdom: rulingKingdom.id,
      secondaryKingdoms: [directionKingdom.id],
      meaning: `Guardião confirmado pelo Tata em edição livre no ${rulingKingdom.name}`,
      beverage: '',
      smoke: '',
      offerings: '',
      herbs: [],
      description: `Ancestral confirmado pelo Tata em edição livre, fora das possibilidades deste cruzamento.`,
    };
  };

  const crossingExusForResolve = (isStep7 && step7ExuEntities) || entityResult.crossingExus || [];
  const crossingPombagirasForResolve =
    (isStep7 && step7PombagiraEntities) || entityResult.crossingPombagiras || [];

  const exuRegente =
    isStep7 && rootGuardians
      ? rootGuardians.exu ||
        resolveAncestralEntity(
          rootGuardians.exuName,
          rootGuardians.exuIsFreeEdit,
          entityResult.ancestralEntities.exuAncestral,
          crossingExusForResolve,
          'exu'
        )
      : resolveAncestralEntity(
          customAncestralExu,
          customAncestralExuFreeEdit,
          entityResult.ancestralEntities.exuAncestral,
          crossingExusForResolve,
          'exu'
        );
  const pombagiraRegente =
    isStep7 && rootGuardians
      ? rootGuardians.pombagira ||
        resolveAncestralEntity(
          rootGuardians.pombagiraName,
          rootGuardians.pombagiraIsFreeEdit,
          entityResult.ancestralEntities.pombagiraAncestral,
          crossingPombagirasForResolve,
          'pombagira'
        )
      : resolveAncestralEntity(
          customAncestralPombagira,
          customAncestralPombagiraFreeEdit,
          entityResult.ancestralEntities.pombagiraAncestral,
          crossingPombagirasForResolve,
          'pombagira'
        );

  const allCatalogExus = allCatalogEntities.filter((e) => e.type === 'exu');
  const allCatalogPombagiras = allCatalogEntities.filter((e) => e.type === 'pombagira');

  const reading = buildCaidaReading(normalizedCast);

  // Possíveis pela regra antiga. Na 7ª caída, cada lado tem o seu cruzamento
  // (1º jogo = Exu, 2º jogo = Pombagira) e as listas vêm dele.
  const crossingExus = (isStep7 && step7ExuEntities) || entityResult.crossingExus || [];
  const crossingPombagiras =
    (isStep7 && step7PombagiraEntities) || entityResult.crossingPombagiras || [];
  const exuPrimaryKey = ((isStep7 && step7ExuPrimaryKingdomKey) ||
    entityResult.primaryKingdomKey) as typeof entityResult.primaryKingdomKey;
  const exuDirectionKey = ((isStep7 && step7ExuDirectionKingdomKey) ||
    entityResult.crossedKingdomKey) as typeof entityResult.crossedKingdomKey;
  const pombaPrimaryKey = ((isStep7 && step7PombagiraPrimaryKingdomKey) ||
    entityResult.primaryKingdomKey) as typeof entityResult.primaryKingdomKey;
  const pombaDirectionKey = ((isStep7 && step7PombagiraDirectionKingdomKey) ||
    entityResult.crossedKingdomKey) as typeof entityResult.crossedKingdomKey;

  // Rótulo da revelação é o cruzamento efetivo de cada jogo da raiz
  // (origem × direção, inclusive jogo parcial), não o do cast da 7ª.
  const castCrossingLabel = `${rulingKingdom.name} × ${directionKingdom.name}`;
  const exuCrossingLabel =
    (step7ExuCrossingLabel && step7ExuCrossingLabel !== '—'
      ? step7ExuCrossingLabel
      : rootGuardians?.exuCrossingLabel) || castCrossingLabel;
  const pombagiraCrossingLabel =
    (step7PombagiraCrossingLabel && step7PombagiraCrossingLabel !== '—'
      ? step7PombagiraCrossingLabel
      : rootGuardians?.pombagiraCrossingLabel) || castCrossingLabel;

  // 7ª caída: linhagem + possibilidades a confirmar + recado final.
  // Só a escolha manual do Tata vale como confirmada (rotulada assim);
  // automático é só a ponte mais próxima do cruzamento.
  const exuConfirmedByTata =
    rootGuardians?.exuConfirmedByTata ??
    (!!customAncestralExu?.trim() &&
      exuRegente?.name.toLowerCase() === customAncestralExu.trim().toLowerCase());
  const pombagiraConfirmedByTata =
    rootGuardians?.pombagiraConfirmedByTata ??
    (!!customAncestralPombagira?.trim() &&
      pombagiraRegente?.name.toLowerCase() === customAncestralPombagira.trim().toLowerCase());
  const seventhAncestry = isStep7
    ? buildSeventhCaidaAncestry(normalizedCast, {
        question: consultationQuestion,
        exuEntities: crossingExus,
        pombagiraEntities: crossingPombagiras,
        exuPrimaryKey,
        exuCrossedKey: exuDirectionKey,
        pombagiraPrimaryKey: pombaPrimaryKey,
        pombagiraCrossedKey: pombaDirectionKey,
        exuCrossingLabel,
        pombagiraCrossingLabel,
        closestExu: exuRegente,
        closestPombagira: pombagiraRegente,
        exuConfirmedByTata,
        pombagiraConfirmedByTata,
        exuConfirmedFreeEdit: customAncestralExuFreeEdit,
        pombagiraConfirmedFreeEdit: customAncestralPombagiraFreeEdit,
      })
    : null;

  const handleChoosePossible = (ent: AncestralEntity) => {
    if (isStep7 && ent.type === 'exu' && onUpdateAncestralExu) {
      onUpdateAncestralExu(ent.name);
    } else if (isStep7 && ent.type === 'pombagira' && onUpdateAncestralPombagira) {
      onUpdateAncestralPombagira(ent.name);
    }
    if (onSelectGuardian) onSelectGuardian(ent.name, ent);
  };

  return (
    <div className="bg-zinc-950/90 border border-amber-500/40 rounded-3xl p-5 md:p-8 shadow-[0_0_25px_rgba(0,0,0,0.5)] space-y-8">
      {/* Header - Caída Num & Title */}
      <div className="space-y-2.5 border-b-2 border-amber-800/60 pb-5">
        <span className="inline-block text-[11px] font-mono uppercase tracking-[0.18em] bg-amber-950 text-amber-300 px-3 py-1 rounded border border-amber-700/70 font-bold">
          Caída {definition.id} de 7
        </span>
        <h3 className="text-2xl md:text-[30px] font-bold font-serif leading-tight text-transparent bg-clip-text bg-gradient-to-r from-amber-100 via-amber-300 to-amber-500">
          {definition.title}
        </h3>
      </div>

      <div className="space-y-6">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-sm md:text-[15px] font-medium text-stone-100">
            {allCowriesClosed
              ? `Todos os búzios fechados • reino regente do tridente: ${directionKingdom.name}`
              : `${cast.openCowries} búzios abertos • ${rulingKingdom.name} → ${directionKingdom.name}`}
          </span>
          <span
            className={`rounded-full border px-3 py-1 text-[11px] font-mono font-bold ${
              isPositive
                ? 'bg-emerald-950 text-emerald-200 border-emerald-700'
                : 'bg-red-950 text-red-200 border-red-700'
            }`}
          >
            Maioral {isPositive ? '(+) aberto' : '(−) fechado'}
          </span>
          <span className="rounded-full border border-purple-800 bg-purple-950/50 px-3 py-1 text-[11px] font-mono text-purple-200">
            Moeda {isSpiritual ? 'Cara · espiritual' : 'Coroa · material'}
          </span>
        </div>

        <CaidaReadingBlock reading={reading} />
      </div>

      <PossibleEntitiesBlock
        title={
          isStep7
            ? `Entidades possíveis — 1º jogo (Exu): ${exuCrossingLabel} · 2º jogo (Pombagira): ${pombagiraCrossingLabel}`
            : `Entidades possíveis: ${castCrossingLabel}`
        }
        subtitle={
          isStep7
            ? `Possibilidades de cada jogo pela regra antiga — ponte direta, quem nasce em cada reino e quem é ligado pelo fundamento secundário. 1º jogo (Exu): ${exuCrossingLabel} · 2º jogo (Pombagira): ${pombagiraCrossingLabel}. A 7ª caída mostra a linhagem e as possibilidades, mas não determina quem são os ancestrais: 1º jogo confirma quem é o Exu. 2º jogo confirma quem é a Pombagira.`
            : `Quem tem ligação com os dois fundamentos desta caída: ponte direta, quem nasce em cada reino e quem é ligado a um deles pelo fundamento secundário. É desta lista que sai quem responde na ${definition.title}.`
        }
        exus={crossingExus}
        pombagiras={crossingPombagiras}
        exuPrimaryKey={exuPrimaryKey}
        exuCrossedKey={exuDirectionKey}
        pombagiraPrimaryKey={pombaPrimaryKey}
        pombagiraCrossedKey={pombaDirectionKey}
        exuGroupTitle={isStep7 ? 'Exus possíveis — 1º jogo (confirmar quem é o Exu)' : 'Exus possíveis'}
        pombagiraGroupTitle={
          isStep7 ? 'Pombagiras possíveis — 2º jogo (confirmar quem é a Pombagira)' : 'Pombagiras possíveis'
        }
        chosenName={chosenEntityName || null}
        onChoose={onSelectGuardian ? handleChoosePossible : undefined}
        chooseLabel="Fixar nesta caída"
        chosenLabel="Fixado nesta caída"
      />

      {(onSelectGuardian || onUpdateAncestralExu || onUpdateAncestralPombagira) && (
        <details className="rounded-xl border border-amber-500/30 bg-black/60 p-3">
          <summary className="cursor-pointer text-[11px] font-mono uppercase tracking-wider text-amber-300 font-bold flex items-center gap-1.5">
            <Edit3 className="w-3.5 h-3.5" />
            Edição livre do Tata — catálogo completo (só se o oráculo responder diferente das
            possibilidades)
          </summary>
          <div className="pt-3 grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
            {onSelectGuardian && (
              <div className="space-y-1">
                <label className="text-[10px] font-mono text-amber-300 uppercase block font-bold">
                  Guardião principal na {definition.id}ª caída (edição livre{chosenEntityFreeEdit ? ' marcada' : ''}):
                </label>
                <select
                  value={chosenEntityName || ''}
                  onChange={(e) => {
                    const val = e.target.value;
                    const found = allCatalogEntities.find((ent) => ent.name === val);
                    onSelectGuardian(val, found);
                  }}
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-2.5 py-1.5 text-xs text-amber-200 focus:border-amber-500 outline-none"
                >
                  <option value="">Automático das possibilidades</option>
                  <optgroup label="Possíveis deste cruzamento">
                    {[...crossingExus, ...crossingPombagiras].map((e) => (
                      <option key={`poss-${e.id}`} value={e.name}>
                        {e.type === 'exu' ? 'Exu' : 'Pombagira'}: {e.name}
                      </option>
                    ))}
                  </optgroup>
                  <optgroup label="Catálogo completo — edição livre do Tata (Exus)">
                    {allCatalogExus.map((e) => (
                      <option key={e.id} value={e.name}>
                        {e.name} ({e.primaryKingdom})
                      </option>
                    ))}
                  </optgroup>
                  <optgroup label="Catálogo completo — edição livre do Tata (Pombagiras)">
                    {allCatalogPombagiras.map((e) => (
                      <option key={e.id} value={e.name}>
                        {e.name} ({e.primaryKingdom})
                      </option>
                    ))}
                  </optgroup>
                </select>
                <input
                  type="text"
                  value={chosenEntityName || ''}
                  onChange={(e) => onSelectGuardian(e.target.value)}
                  placeholder="Ou digite o nome se respondeu outro..."
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-2.5 py-1 text-[11px] text-stone-200 focus:border-amber-500 outline-none"
                />
              </div>
            )}
            {onUpdateAncestralExu && (
              <div className="space-y-1">
                <label className="text-[10px] font-mono text-red-400 uppercase block font-bold">
                  Exu confirmado pelo Tata (edição livre{customAncestralExuFreeEdit ? ' marcada' : ''}):{' '}
                  {customAncestralExu?.trim() ||
                    `nenhum confirmado — ponte mais próxima: ${step7ExuSuggestedName || exuRegente?.name || '—'} (a confirmar no 1º jogo)`}
                </label>
                <select
                  value={customAncestralExu || ''}
                  onChange={(e) => onUpdateAncestralExu(e.target.value)}
                  className="w-full bg-zinc-900 border border-red-900/60 rounded-xl px-2.5 py-1.5 text-xs text-red-200 focus:border-red-500 outline-none"
                >
                  <option value="">
                    Automático — ponte mais próxima, a confirmar jogando (
                    {step7ExuSuggestedName || entityResult.ancestralEntities.exuAncestral?.name || '—'})
                  </option>
                  <optgroup label="Exus possíveis deste cruzamento">
                    {crossingExus.map((e) => (
                      <option key={`poss-exu-${e.id}`} value={e.name}>
                        {e.name}
                      </option>
                    ))}
                  </optgroup>
                  <optgroup label="Catálogo completo — edição livre do Tata">
                    {allCatalogExus.map((e) => (
                      <option key={e.id} value={e.name}>
                        {e.name} ({e.primaryKingdom})
                      </option>
                    ))}
                  </optgroup>
                </select>
                <input
                  type="text"
                  value={customAncestralExu ?? ''}
                  onChange={(e) => onUpdateAncestralExu(e.target.value)}
                  placeholder="Ou digite o Exu que respondeu..."
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-2.5 py-1 text-[11px] text-stone-200 focus:border-red-500 outline-none"
                />
              </div>
            )}
            {onUpdateAncestralPombagira && (
              <div className="space-y-1">
                <label className="text-[10px] font-mono text-purple-300 uppercase block font-bold">
                  Pombagira confirmada pelo Tata (edição livre{customAncestralPombagiraFreeEdit ? ' marcada' : ''}):{' '}
                  {customAncestralPombagira?.trim() ||
                    `nenhuma confirmada — ponte mais próxima: ${step7PombagiraSuggestedName || pombagiraRegente?.name || '—'} (a confirmar no 2º jogo)`}
                </label>
                <select
                  value={customAncestralPombagira || ''}
                  onChange={(e) => onUpdateAncestralPombagira(e.target.value)}
                  className="w-full bg-zinc-900 border border-purple-900/60 rounded-xl px-2.5 py-1.5 text-xs text-purple-200 focus:border-purple-500 outline-none"
                >
                  <option value="">
                    Automático — ponte mais próxima, a confirmar jogando (
                    {step7PombagiraSuggestedName ||
                      entityResult.ancestralEntities.pombagiraAncestral?.name ||
                      '—'})
                  </option>
                  <optgroup label="Pombagiras possíveis deste cruzamento">
                    {crossingPombagiras.map((e) => (
                      <option key={`poss-pg-${e.id}`} value={e.name}>
                        {e.name}
                      </option>
                    ))}
                  </optgroup>
                  <optgroup label="Catálogo completo — edição livre do Tata">
                    {allCatalogPombagiras.map((e) => (
                      <option key={e.id} value={e.name}>
                        {e.name} ({e.primaryKingdom})
                      </option>
                    ))}
                  </optgroup>
                </select>
                <input
                  type="text"
                  value={customAncestralPombagira ?? ''}
                  onChange={(e) => onUpdateAncestralPombagira(e.target.value)}
                  placeholder="Ou digite a Pombagira que respondeu..."
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-2.5 py-1 text-[11px] text-stone-200 focus:border-purple-500 outline-none"
                />
              </div>
            )}
          </div>
          {(customAncestralExu || customAncestralPombagira) && (
            <button
              type="button"
              onClick={() => {
                if (onUpdateAncestralExu) onUpdateAncestralExu('');
                if (onUpdateAncestralPombagira) onUpdateAncestralPombagira('');
              }}
              className="mt-2 text-[10px] font-mono text-stone-400 hover:text-amber-300 flex items-center gap-1 cursor-pointer"
            >
              <RotateCw className="w-3 h-3" />
              Voltar ao automático das possibilidades
            </button>
          )}
        </details>
      )}

      {/* 7ª CAÍDA: LINHAGEM, POSSIBILIDADES A CONFIRMAR E, NO FINAL, O QUE OS ANCESTRAIS QUEREM DIZER */}
      {isStep7 && seventhAncestry && <SeventhCaidaAncestryBlock ancestry={seventhAncestry} />}
    </div>
  );
};
