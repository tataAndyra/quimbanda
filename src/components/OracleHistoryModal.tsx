import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  History,
  Trash2,
  Download,
  Upload,
  Search,
  Calendar,
  CheckCircle2,
  X,
  ChevronRight,
  BookOpen,
  User,
  FileText,
  Clock,
  ShieldCheck,
  RotateCw,
  Copy
} from "lucide-react";
import { FlamingSevenStar } from './FlamingSevenStar';
import { PastReading, PastReadingStep } from "../types";

interface OracleHistoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectReading?: (reading: PastReading) => void;
}

export const OracleHistoryModal: React.FC<OracleHistoryModalProps> = ({
  isOpen,
  onClose,
  onSelectReading,
}) => {
  const [readings, setReadings] = useState<PastReading[]>([]);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedReading, setSelectedReading] = useState<PastReading | null>(null);
  const [editingNotesId, setEditingNotesId] = useState<string | null>(null);
  const [noteDraft, setNoteDraft] = useState<string>("");
  const [actionNotice, setActionNotice] = useState<string | null>(null);

  const showNotice = (msg: string) => {
    setActionNotice(msg);
    setTimeout(() => setActionNotice(null), 3500);
  };

  const handleCopyReading = (reading: PastReading, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    const dateStr = new Date(reading.timestamp).toLocaleString("pt-BR");
    const lines: string[] = [
      `ORÁCULO QUIMBANDA YPYKUÉRA — FAMÍLIA KA'AUNA `,
      `Data: ${dateStr}`,
      `Consulta: ${reading.question || "Consulta Oracular de 7 Caídas"}`,
    ];
    if (reading.ancestralExu || reading.ancestralPombagira) {
      lines.push(
        `\nLINHAGEM (7ª CAÍDA) — possibilidades mais próximas registradas, a confirmar jogando (1º jogo Exu, 2º jogo Pombagira):`,
        `Exu mais próximo do cruzamento: ${reading.ancestralExu || "—"}`,
        `Pombagira mais próxima do cruzamento: ${reading.ancestralPombagira || "—"}`
      );
    }
    if (reading.caidasSummary && reading.caidasSummary.length > 0) {
      lines.push(`\nDETALHAMENTO DAS CAÍDAS:`);
      reading.caidasSummary.forEach((s) => {
        const cowrieLabel =
          s.openCowries === 0 ? "todos os búzios fechados" : `${s.openCowries} búzios`;
        lines.push(
          `${s.step}ª Caída (${s.title}): Origem ${s.rulingKingdom} (${cowrieLabel}) ➔ Alvo ${s.directionKingdom} | Búzio Negro: ${
            s.maioral === "positive" ? "Maioral (+)" : "Maioral (−)"
          }`
        );
      });
    }
    if (reading.notes) {
      lines.push(`\nANOTAÇÕES SACERDOTAIS:\n${reading.notes}`);
    }
    navigator.clipboard.writeText(lines.join("\n"));
    showNotice("Texto completo da consulta copiado para a área de transferência!");
  };

  const loadHistory = () => {
    try {
      const stored = localStorage.getItem("ypykuera-readings");
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed)) {
          setReadings(parsed);
          return;
        }
      }
      setReadings([]);
    } catch (e) {
      console.error("Erro ao carregar histórico do oráculo:", e);
      setReadings([]);
    }
  };

  useEffect(() => {
    if (isOpen) {
      loadHistory();
      setSelectedReading(null);
      setEditingNotesId(null);
    }
  }, [isOpen]);

  const saveReadingsToStorage = (updated: PastReading[]) => {
    setReadings(updated);
    try {
      localStorage.setItem("ypykuera-readings", JSON.stringify(updated));
    } catch (e) {
      console.error("Erro ao salvar no banco local:", e);
    }
  };

  const [confirmClearAll, setConfirmClearAll] = useState<boolean>(false);

  const handleDeleteReading = (id: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    const updated = readings.filter((r) => r.id !== id);
    saveReadingsToStorage(updated);
    if (selectedReading?.id === id) {
      setSelectedReading(null);
    }
    showNotice("Registro removido do histórico com sucesso.");
  };

  const handleClearAllHistory = () => {
    if (readings.length === 0) return;
    if (!confirmClearAll) {
      setConfirmClearAll(true);
      showNotice("Clique em 'Limpar' novamente para confirmar a exclusão de todo o histórico.");
      setTimeout(() => setConfirmClearAll(false), 4000);
      return;
    }
    saveReadingsToStorage([]);
    setSelectedReading(null);
    setConfirmClearAll(false);
    showNotice("Todo o histórico de consultas foi limpo.");
  };

  const handleSaveNotes = (id: string) => {
    const updated = readings.map((r) => {
      if (r.id === id) {
        return { ...r, notes: noteDraft };
      }
      return r;
    });
    saveReadingsToStorage(updated);
    if (selectedReading && selectedReading.id === id) {
      setSelectedReading({ ...selectedReading, notes: noteDraft });
    }
    setEditingNotesId(null);
    showNotice("Anotações da consulta salvas no banco de dados.");
  };

  const handleExportJSON = () => {
    if (readings.length === 0) {
      showNotice("Não há registros salvos para exportar.");
      return;
    }
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(readings, null, 2));
    const downloadAnchor = document.createElement("a");
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute(
      "download",
      `quimbanda_oraculo_backup_${new Date().toISOString().slice(0, 10)}.json`
    );
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    showNotice("Backup do banco de dados baixado com sucesso (.json).");
  };

  const handleImportJSON = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const content = event.target?.result as string;
        const imported = JSON.parse(content);
        if (Array.isArray(imported)) {
          // Merge avoiding duplicated IDs
          const existingIds = new Set(readings.map((r) => r.id));
          const newEntries = imported.filter((r) => r && r.id && !existingIds.has(r.id));
          const merged = [...newEntries, ...readings];
          saveReadingsToStorage(merged);
          showNotice(`${newEntries.length} novo(s) registro(s) restaurado(s) com sucesso.`);
        } else {
          showNotice("O arquivo selecionado não possui uma estrutura válida de histórico.");
        }
      } catch (err) {
        showNotice("Erro ao ler o arquivo JSON de backup.");
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  };

  if (!isOpen) return null;

  const filteredReadings = readings.filter((r) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    const matchQuestion = r.question?.toLowerCase().includes(q);
    const matchExu = r.ancestralExu?.toLowerCase().includes(q);
    const matchPomba = r.ancestralPombagira?.toLowerCase().includes(q);
    const matchNotes = r.notes?.toLowerCase().includes(q);
    const matchDate = new Date(r.timestamp).toLocaleDateString("pt-BR").includes(q);
    const matchKingdoms = r.caidasSummary?.some(
      (s) =>
        s.rulingKingdom.toLowerCase().includes(q) ||
        s.directionKingdom.toLowerCase().includes(q)
    );
    return matchQuestion || matchExu || matchPomba || matchNotes || matchDate || matchKingdoms;
  });

  return (
    <div className="fixed inset-0 z-[99995] flex items-center justify-center p-2 sm:p-4 bg-black/90 backdrop-blur-md animate-fadeIn select-text">
      <div className="relative w-full max-w-4xl bg-zinc-950 border border-amber-500/40 rounded-3xl shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col">
        {/* Header Ribbon */}
        <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-red-600 via-amber-500 to-red-600" />

        {/* Modal Header */}
        <div className="p-5 md:p-6 bg-gradient-to-b from-zinc-900/90 to-zinc-950 border-b border-zinc-800 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
              <History className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl md:text-2xl font-serif text-amber-100 font-bold flex items-center gap-2">
                Banco de Registros do Oráculo
              </h2>
              <p className="text-xs text-stone-400 font-mono">
                {readings.length} consulta(s) gravada(s) localmente no dispositivo
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <label
              htmlFor="import-oracle-backup"
              className="cursor-pointer px-3 py-1.5 bg-zinc-900 hover:bg-zinc-800 text-stone-300 border border-zinc-700 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors"
              title="Importar Backup JSON"
            >
              <Upload className="w-3.5 h-3.5 text-amber-400" />
              <span className="hidden sm:inline">Restaurar</span>
            </label>
            <input
              id="import-oracle-backup"
              type="file"
              accept=".json"
              onChange={handleImportJSON}
              className="hidden"
            />

            <button
              onClick={handleExportJSON}
              className="px-3 py-1.5 bg-zinc-900 hover:bg-zinc-800 text-stone-300 border border-zinc-700 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors"
              title="Exportar Backup JSON"
            >
              <Download className="w-3.5 h-3.5 text-amber-400" />
              <span className="hidden sm:inline">Backup</span>
            </button>

            {readings.length > 0 && (
              <button
                onClick={handleClearAllHistory}
                className="px-3 py-1.5 bg-red-950/50 hover:bg-red-900/60 text-red-300 border border-red-800/60 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors"
                title="Limpar todos os registros"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Limpar</span>
              </button>
            )}

            <button
              onClick={onClose}
              className="p-2 text-stone-400 hover:text-white bg-zinc-900 rounded-xl border border-zinc-800 hover:border-zinc-700 transition-all ml-1"
              title="Fechar"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Action Notice Alert Toast */}
        {actionNotice && (
          <div className="bg-amber-950/80 border-b border-amber-500/40 text-amber-200 px-4 py-2 text-xs flex items-center justify-between">
            <span className="flex items-center gap-2">
              <FlamingSevenStar size={16} showBorder={false} />
              {actionNotice}
            </span>
            <button onClick={() => setActionNotice(null)} className="text-amber-400 hover:text-white">
              ✕
            </button>
          </div>
        )}

        {/* Search Bar */}
        <div className="p-4 bg-zinc-950 border-b border-zinc-800/80">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-stone-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Pesquisar por data, reino, guardião revelado ou notas do sacerdote..."
              className="w-full bg-black border border-zinc-800 text-stone-200 text-xs pl-9 pr-4 py-2.5 rounded-xl focus:outline-none focus:border-amber-500/50 transition-colors"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-stone-500 hover:text-stone-300"
              >
                Limpar
              </button>
            )}
          </div>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-4">
          {readings.length === 0 ? (
            <div className="text-center py-16 space-y-3">
              <div className="w-14 h-14 bg-zinc-900 rounded-full flex items-center justify-center mx-auto border border-zinc-800 text-stone-600">
                <BookOpen className="w-7 h-7" />
              </div>
              <h3 className="text-stone-300 font-serif font-bold text-lg">
                Nenhuma Consulta Salva no Banco
              </h3>
              <p className="text-xs text-stone-400 max-w-sm mx-auto leading-relaxed">
                Quando você realizar uma leitura ritualística completa de 7 Caídas ou jogadas no Oráculo, elas serão registradas automaticamente aqui para seu estudo e histórico sacerdotal.
              </p>
            </div>
          ) : filteredReadings.length === 0 ? (
            <div className="text-center py-12 text-stone-400 text-xs">
              Nenhum registro corresponde ao termo de pesquisa "{searchQuery}".
            </div>
          ) : selectedReading ? (
            /* DETAILED VIEW OF SINGLE READING */
            <div className="space-y-6 animate-fadeIn">
              <button
                onClick={() => setSelectedReading(null)}
                className="text-xs text-amber-400 hover:text-amber-300 flex items-center gap-1 font-semibold"
              >
                ← Voltar para a lista de consultas
              </button>

              <div className="bg-black/90 p-5 md:p-6 rounded-2xl border border-amber-500/40 space-y-4 shadow-xl">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-800 pb-4">
                  <div className="space-y-1">
                    <span className="text-[10px] font-mono uppercase bg-amber-500/20 text-amber-300 px-2 py-0.5 rounded border border-amber-500/40 font-bold">
                      {selectedReading.totalCaidas ? `${selectedReading.totalCaidas} Caídas Litúrgicas` : "Jogada Oracular"}
                    </span>
                    <h3 className="text-xl md:text-2xl font-serif text-amber-200 font-bold">
                      {selectedReading.question || "Consulta Oracular de Quimbanda"}
                    </h3>
                  </div>
                  <div className="text-right text-xs text-stone-400 font-mono">
                    <div>{new Date(selectedReading.timestamp).toLocaleDateString("pt-BR", { dateStyle: "full" })}</div>
                    <div className="text-stone-400">{new Date(selectedReading.timestamp).toLocaleTimeString("pt-BR")}</div>
                  </div>
                </div>

                {/* Ancestral Guardian Revelation if Present */}
                {(selectedReading.ancestralExu || selectedReading.ancestralPombagira) && (
                  <div className="bg-gradient-to-r from-red-950/70 via-black to-purple-950/70 p-4 md:p-5 rounded-2xl border border-amber-500/50 space-y-3">
                    <div className="flex items-center gap-2 text-xs font-serif font-bold text-amber-300">
                      <FlamingSevenStar size={16} showBorder={false} />
                      <span>Linhagem da 7ª Caída — possibilidades mais próximas registradas, a confirmar jogando</span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                      {selectedReading.ancestralExu && (
                        <div className="bg-black/80 p-3 rounded-xl border border-red-800/60">
                          <span className="text-[10px] font-mono uppercase text-red-400 block font-bold">Exu mais próximo do cruzamento (a confirmar no 1º jogo)</span>
                          <span className="text-base font-serif text-amber-200 font-bold">{selectedReading.ancestralExu}</span>
                        </div>
                      )}
                      {selectedReading.ancestralPombagira && (
                        <div className="bg-black/80 p-3 rounded-xl border border-purple-800/60">
                          <span className="text-[10px] font-mono uppercase text-purple-400 block font-bold">Pombagira mais próxima do cruzamento (a confirmar no 2º jogo)</span>
                          <span className="text-base font-serif text-amber-200 font-bold">{selectedReading.ancestralPombagira}</span>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* 7 Caídas Steps Breakdown */}
                {selectedReading.caidasSummary && selectedReading.caidasSummary.length > 0 && (
                  <div className="space-y-3 pt-2">
                    <h4 className="text-xs uppercase font-mono text-stone-400 tracking-wider font-bold">
                      Detalhamento dos 7 Lançamentos Oraculares:
                    </h4>
                    <div className="space-y-2">
                      {selectedReading.caidasSummary.map((step, sIdx) => {
                        const isPos = step.maioral === "positive";
                        return (
                          <div
                            key={sIdx}
                            className="bg-zinc-900/70 p-3.5 rounded-xl border border-zinc-800 flex flex-wrap items-center justify-between gap-3 text-xs"
                          >
                            <div className="space-y-1">
                              <div className="flex items-center gap-2">
                                <span className="w-5 h-5 rounded-full bg-amber-500/20 text-amber-300 font-mono font-bold flex items-center justify-center text-[10px]">
                                  {step.step}
                                </span>
                                <span className="font-serif font-bold text-stone-200 text-sm">{step.title}</span>
                              </div>
                              <div className="text-[11px] text-stone-400 font-mono">
                                Origem: <strong className="text-red-400">{step.rulingKingdom}</strong> ({step.openCowries === 0 ? "todos fechados" : `${step.openCowries} búzios`}) ➔ Alvo: <strong className="text-blue-400">{step.directionKingdom}</strong>
                              </div>
                            </div>

                            <div className="flex items-center gap-2">
                              <span
                                className={`px-2.5 py-1 rounded-lg border font-mono font-bold text-[10px] flex items-center gap-1 ${
                                  isPos
                                    ? "bg-emerald-950/80 text-emerald-300 border-emerald-800"
                                    : "bg-red-950/80 text-red-300 border-red-800"
                                }`}
                              >
                                {isPos ? <CheckCircle2 className="w-3 h-3 text-emerald-400" /> : <FlamingSevenStar size={12} showBorder={false} />}
                                Búzio Negro: {isPos ? "Maioral (+)" : "Maioral (−)"}
                              </span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Notes / Sacerdotal Commentary */}
                <div className="pt-3 border-t border-zinc-800 space-y-2">
                  <div className="flex items-center justify-between">
                    <label className="text-xs uppercase font-mono text-stone-400 tracking-wider font-bold flex items-center gap-1.5">
                      <FileText className="w-3.5 h-3.5 text-amber-400" />
                      Anotações do Sacerdote / Consulente:
                    </label>
                    {editingNotesId !== selectedReading.id && (
                      <button
                        onClick={() => {
                          setEditingNotesId(selectedReading.id);
                          setNoteDraft(selectedReading.notes || "");
                        }}
                        className="text-[11px] text-amber-400 hover:underline"
                      >
                        {selectedReading.notes ? "Editar anotação" : "+ Adicionar anotação"}
                      </button>
                    )}
                  </div>

                  {editingNotesId === selectedReading.id ? (
                    <div className="space-y-2">
                      <textarea
                        value={noteDraft}
                        onChange={(e) => setNoteDraft(e.target.value)}
                        placeholder="Digite aqui as observações, trabalhos prescritos, banhos recomendados ou nome do consulente..."
                        rows={3}
                        className="w-full bg-zinc-950 border border-amber-500/40 text-stone-200 text-xs p-3 rounded-xl focus:outline-none"
                      />
                      <div className="flex justify-end gap-2">
                        <button
                          onClick={() => setEditingNotesId(null)}
                          className="px-3 py-1 bg-zinc-900 text-stone-400 rounded-lg text-xs hover:text-white"
                        >
                          Cancelar
                        </button>
                        <button
                          onClick={() => handleSaveNotes(selectedReading.id)}
                          className="px-3 py-1 bg-amber-500 text-slate-950 font-bold rounded-lg text-xs hover:bg-amber-400"
                        >
                          Salvar Anotação
                        </button>
                      </div>
                    </div>
                  ) : (
                    <p className="text-xs text-stone-300 bg-zinc-950 p-3 rounded-xl border border-zinc-800 italic">
                      {selectedReading.notes || "Nenhuma anotação registrada para esta consulta."}
                    </p>
                  )}
                </div>

                <div className="pt-2 flex flex-wrap justify-between items-center gap-2">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleCopyReading(selectedReading)}
                      className="text-xs text-amber-300 hover:text-amber-200 flex items-center gap-1.5 px-3 py-1.5 bg-amber-950/50 border border-amber-500/50 rounded-xl font-semibold"
                    >
                      <Copy className="w-3.5 h-3.5" /> Copiar Consulta Completa
                    </button>
                    <button
                      onClick={() => handleDeleteReading(selectedReading.id)}
                      className="text-xs text-red-400 hover:text-red-300 flex items-center gap-1.5 px-3 py-1.5 bg-red-950/40 border border-red-900/50 rounded-xl"
                    >
                      <Trash2 className="w-3.5 h-3.5" /> Excluir esta consulta
                    </button>
                  </div>

                  <button
                    onClick={() => setSelectedReading(null)}
                    className="text-xs text-stone-300 hover:text-white px-4 py-1.5 bg-zinc-900 rounded-xl border border-zinc-800"
                  >
                    Voltar
                  </button>
                </div>
              </div>
            </div>
          ) : (
            /* LIST OF SAVED READINGS */
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {filteredReadings.map((reading) => {
                const dateObj = new Date(reading.timestamp);
                const hasAncestral = reading.ancestralExu || reading.ancestralPombagira;

                return (
                  <div
                    key={reading.id}
                    onClick={() => setSelectedReading(reading)}
                    className="bg-black/80 hover:bg-zinc-900/90 border border-zinc-850 hover:border-amber-500/50 rounded-2xl p-4.5 cursor-pointer transition-all space-y-3 flex flex-col justify-between group shadow-lg"
                  >
                    <div className="space-y-2">
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-1.5 text-[11px] font-mono text-amber-400/90">
                          <Calendar className="w-3.5 h-3.5 text-stone-400" />
                          <span>{dateObj.toLocaleDateString("pt-BR")}</span>
                          <span className="text-stone-400">•</span>
                          <span>{dateObj.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" })}</span>
                        </div>

                        <span className="text-[10px] font-mono uppercase bg-zinc-900 px-2 py-0.5 rounded border border-zinc-800 text-stone-300 shrink-0">
                          {reading.totalCaidas ? `${reading.totalCaidas} Caídas` : "Jogo"}
                        </span>
                      </div>

                      <h4 className="text-base font-serif font-bold text-stone-100 group-hover:text-amber-200 transition-colors leading-snug line-clamp-1">
                        {reading.question || "Consulta Oracular de 7 Caídas"}
                      </h4>

                      {hasAncestral && (
                        <div className="text-xs text-amber-300/90 font-serif flex items-center gap-1 bg-amber-950/30 px-2.5 py-1 rounded-lg border border-amber-900/40">
                          <FlamingSevenStar size={12} showBorder={false} className="shrink-0" />
                          <span className="truncate">
                            Possibilidades mais próximas (a confirmar): {reading.ancestralExu || ""} {reading.ancestralPombagira ? `& ${reading.ancestralPombagira}` : ""}
                          </span>
                        </div>
                      )}

                      {reading.notes && (
                        <p className="text-[11px] text-stone-400 line-clamp-2 italic">
                          "{reading.notes}"
                        </p>
                      )}
                    </div>

                    <div className="pt-2 border-t border-zinc-850/80 flex items-center justify-between text-xs text-stone-400">
                      <span className="text-[11px] font-mono text-amber-500/80 group-hover:text-amber-400 flex items-center gap-1">
                        Ver detalhes <ChevronRight className="w-3 h-3" />
                      </span>

                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={(e) => handleCopyReading(reading, e)}
                          className="text-amber-400 hover:text-amber-300 p-1 transition-colors"
                          title="Copiar Texto da Consulta"
                        >
                          <Copy className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={(e) => handleDeleteReading(reading.id, e)}
                          className="text-stone-500 hover:text-red-400 p-1 transition-colors"
                          title="Excluir"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-zinc-950 border-t border-zinc-800/80 flex flex-wrap items-center justify-between gap-3 text-xs text-stone-400">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Banco de Dados Local Ativo (Persistência Offline & Nuvem)</span>
          </div>

          <button
            onClick={onClose}
            className="px-4 py-2 bg-zinc-900 hover:bg-zinc-800 text-stone-200 rounded-xl font-semibold transition-colors ml-auto"
          >
            Fechar
          </button>
        </div>
      </div>
    </div>
  );
};
