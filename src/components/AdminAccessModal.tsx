import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ShieldCheck,
  X,
  Key,
  Copy,
  CheckCircle2,
  Send,
  Trash2,
  Search,
  Mail,
  Clock,
  FileText,
  AlertTriangle,
} from 'lucide-react';
import { FlamingSevenStar } from './FlamingSevenStar';
import { SubscriptionState } from './SubscriptionModal';
import {
  generateClientKey,
  generateUniversalToken,
  PlanType,
  PLAN_CONFIGS,
  loginMaster,
  IssuedLicenseRecord,
  getIssuedLicenses,
  saveIssuedLicense,
  deleteIssuedLicense,
  clearAllIssuedLicenses,
} from '../utils/licenseManager';

interface AdminAccessModalProps {
  isOpen: boolean;
  onClose: () => void;
  onUpdateSubscription: (sub: SubscriptionState) => void;
  isAdmin?: boolean;
  onOpenBookPdfModal?: () => void;
  onOpenTataConsultation?: () => void;
}

export const AdminAccessModal: React.FC<AdminAccessModalProps> = ({
  isOpen,
  onClose,
  onUpdateSubscription,
  isAdmin = false,
  onOpenBookPdfModal,
  onOpenTataConsultation,
}) => {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');

  // Key Generator State
  const [clientEmail, setClientEmail] = useState('');
  const [selectedPlan, setSelectedPlan] = useState<PlanType>('mensal');
  const [generatedKey, setGeneratedKey] = useState<string>('');
  const [copiedKey, setCopiedKey] = useState(false);
  const [copiedMsg, setCopiedMsg] = useState(false);

  // Issued Licenses Registry State
  const [issuedLicenses, setIssuedLicenses] = useState<IssuedLicenseRecord[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedRegistryId, setCopiedRegistryId] = useState<string | null>(null);
  const [copiedWhatsappId, setCopiedWhatsappId] = useState<string | null>(null);
  const [copiedAllRegistry, setCopiedAllRegistry] = useState(false);
  const [confirmClearAll, setConfirmClearAll] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setIssuedLicenses(getIssuedLicenses());
    }
  }, [isOpen]);

  const activateMasterOnDevice = (
    autoClose: boolean = false,
    sess?: { token: string; expiresAt: string; subscriberId: string; userEmail: string } | null
  ) => {
    let token = sess?.token || "";
    let expiresAt = sess?.expiresAt || "";
    let subscriberId = sess?.subscriberId || "";
    let userEmail = sess?.userEmail || "";
    if (!token) {
      try {
        const raw = localStorage.getItem("quimbanda_subscription");
        if (raw) {
          const p = JSON.parse(raw);
          if (typeof p?.activationKey === "string" && p.activationKey.startsWith("SRV1.")) {
            token = p.activationKey;
            expiresAt = p.expiresAt || expiresAt;
            subscriberId = p.subscriberId || subscriberId;
            userEmail = p.userEmail || userEmail;
          }
        }
      } catch {}
    }
    if (!token) {
      setIsAdminLoggedIn(false);
      return;
    }
    if (!expiresAt) {
      const futureDate = new Date();
      futureDate.setDate(futureDate.getDate() + 3650);
      expiresAt = futureDate.toISOString();
    }
    if (!subscriberId) subscriberId = "MASTER-SACERDOTAL-777";
    if (!userEmail) userEmail = "tata@quimbandaypykuera.com";

    onUpdateSubscription({
      status: "active",
      plan: "master",
      planName: "Acesso Mestre Sacerdotal (Admin)",
      expiresAt,
      userEmail,
      subscriberId,
      signature: token,
      activationKey: token,
    });

    setStatusMessage("Acesso Mestre Sacerdotal ativado! Tudo liberado (Cópia de textos, Banco de Registros e Grimório Completo).");
    if (autoClose) {
      setTimeout(() => {
        handleCloseModal();
      }, 900);
    }
  };

  const handleCloseModal = () => {
    setIsAdminLoggedIn(false);
    setPassword('');
    setError('');
    setStatusMessage('');
    setConfirmClearAll(false);
    onClose();
  };

  const handleLogin = async () => {
    const sess = await loginMaster(password);
    if (sess && sess.valid && sess.token) {
      setIsAdminLoggedIn(true);
      setError('');
      setPassword('');
      setIssuedLicenses(getIssuedLicenses());
      activateMasterOnDevice(false, {
        token: sess.token,
        expiresAt: sess.expiresAt || "",
        subscriberId: sess.subscriberId || "MASTER-SACERDOTAL-777",
        userEmail: sess.userEmail || "tata@quimbandaypykuera.com",
      });
    } else {
      setError('Palavra-passe mestra incorreta. Acesso negado.');
    }
  };

  const handleLogout = () => {
    try {
      localStorage.removeItem("quimbanda_subscription");
    } catch {}
    onUpdateSubscription({
      status: "inactive",
      plan: "free",
      planName: "Acesso Gratuito (Limitado)",
      expiresAt: new Date().toISOString(),
      userEmail: "",
      subscriberId: "GRATIS",
    });
    setIsAdminLoggedIn(false);
    setPassword("");
    setError("");
    handleCloseModal();
  };

  const handleUnlockSelf = () => {
    activateMasterOnDevice(true);
  };

  const handleGenerateKey = async () => {
    if (!clientEmail.trim()) {
      setStatusMessage("Por favor, digite o e-mail do comprador antes de gerar a chave.");
      return;
    }
    setStatusMessage('');
    const key = await generateClientKey(clientEmail, selectedPlan);
    if (!key) {
      setStatusMessage("Sessão admin expirada ou servidor indisponível. Entre de novo no Painel e tente gerar a chave.");
      return;
    }
    setGeneratedKey(key);
    setCopiedKey(false);
    setCopiedMsg(false);

    // Salva automaticamente no registro de senhas/chaves geradas
    saveIssuedLicense({
      email: clientEmail.trim().toLowerCase(),
      key,
      plan: selectedPlan,
      type: "vinculada",
    });
    setIssuedLicenses(getIssuedLicenses());
  };

  const handleGenerateToken = async () => {
    setStatusMessage('');
    const token = await generateUniversalToken(selectedPlan);
    if (!token) {
      setStatusMessage("Sessão admin expirada ou servidor indisponível. Entre de novo no Painel e tente gerar o token.");
      return;
    }
    setGeneratedKey(token);
    setCopiedKey(false);
    setCopiedMsg(false);

    // Salva automaticamente no registro (usa o e-mail preenchido se houver, ou identifica como Token Pré-Pago)
    saveIssuedLicense({
      email: clientEmail.trim()
        ? clientEmail.trim().toLowerCase()
        : "Token Pré-Pago (Universal)",
      key: token,
      plan: selectedPlan,
      type: "token_prepago",
    });
    setIssuedLicenses(getIssuedLicenses());
  };

  const handleDeleteRecord = (record: IssuedLicenseRecord) => {
    const updated = deleteIssuedLicense(record.id);
    setIssuedLicenses(updated);
    if (generatedKey === record.key) {
      setGeneratedKey('');
    }
    setStatusMessage(`Senha/Chave [${record.key}] de (${record.email}) deletada do registro!`);
  };

  const handleClearAllRecords = () => {
    const updated = clearAllIssuedLicenses();
    setIssuedLicenses(updated);
    setConfirmClearAll(false);
    setGeneratedKey('');
    setStatusMessage("Todas as senhas/chaves do registro foram deletadas.");
  };

  const copyToClipboard = (text: string, isFullMsg: boolean = false) => {
    navigator.clipboard.writeText(text);
    if (isFullMsg) {
      setCopiedMsg(true);
      setTimeout(() => setCopiedMsg(false), 2500);
    } else {
      setCopiedKey(true);
      setTimeout(() => setCopiedKey(false), 2500);
    }
  };

  const buildWhatsappMessage = (email: string, key: string, pName: string) => {
    const displayEmail =
      email && !email.startsWith("Token Pré-Pago") ? email : "(Seu E-mail de Compra)";
    return `*QUIMBANDA YPYKUÉRA - ACESSO LIBERADO* \n\nOlá! Seu acesso ao Grimório Sagrado e Oráculo foi ativado com sucesso.\n\n*Seu E-mail:* ${displayEmail}\n*Sua Chave Oficial:* ${key}\n*Plano:* ${pName}\n\n*Acesse agora no site oficial e insira seu e-mail e chave para desbloquear!*`;
  };

  const handleCopyRecordKey = (record: IssuedLicenseRecord) => {
    navigator.clipboard.writeText(`${record.email} | ${record.key}`);
    setCopiedRegistryId(record.id);
    setTimeout(() => setCopiedRegistryId(null), 2000);
  };

  const handleCopyRecordOnlyKey = (record: IssuedLicenseRecord) => {
    navigator.clipboard.writeText(record.key);
    setCopiedRegistryId(record.id);
    setTimeout(() => setCopiedRegistryId(null), 2000);
  };

  const handleCopyRecordWhatsapp = (record: IssuedLicenseRecord) => {
    const msg = buildWhatsappMessage(record.email, record.key, record.planName);
    navigator.clipboard.writeText(msg);
    setCopiedWhatsappId(record.id);
    setTimeout(() => setCopiedWhatsappId(null), 2000);
  };

  const handleCopyAllRecords = () => {
    if (issuedLicenses.length === 0) return;
    const lines = issuedLicenses.map(
      (item, idx) =>
        `${idx + 1}. E-MAIL: ${item.email} | CHAVE: ${item.key} | PLANO: ${item.planName} (${item.days}d) | DATA: ${new Date(
          item.createdAt
        ).toLocaleDateString('pt-BR')}`
    );
    const header = `=== REGISTRO DE SENHAS E CHAVES LIBERADAS - QUIMBANDA YPYKUÉRA (${issuedLicenses.length}) ===\n\n`;
    navigator.clipboard.writeText(header + lines.join('\n'));
    setCopiedAllRegistry(true);
    setTimeout(() => setCopiedAllRegistry(false), 2500);
  };

  const filteredLicenses = issuedLicenses.filter((item) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      item.email.toLowerCase().includes(q) ||
      item.key.toLowerCase().includes(q) ||
      item.planName.toLowerCase().includes(q)
    );
  });

  const planName = PLAN_CONFIGS[selectedPlan]?.name || "Plano";
  const whatsappTemplate = buildWhatsappMessage(clientEmail.trim(), generatedKey, planName);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/90 backdrop-blur-md"
            onClick={handleCloseModal}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            className="relative w-full max-w-3xl bg-zinc-950 border border-zinc-800 rounded-3xl shadow-2xl overflow-hidden p-5 md:p-8 text-left max-h-[92vh] overflow-y-auto"
          >
            <button
              onClick={handleCloseModal}
              className="absolute top-5 right-5 p-2 text-stone-400 hover:text-stone-200 rounded-full hover:bg-zinc-900 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {!(isAdminLoggedIn || isAdmin) ? (
              <div className="text-center space-y-4 py-4 max-w-md mx-auto">
                <div className="mx-auto w-14 h-14 bg-amber-900/20 border border-amber-500/30 rounded-2xl flex items-center justify-center mb-2">
                  <Key className="w-7 h-7 text-amber-500" />
                </div>

                <h3 className="text-2xl font-serif text-stone-100 font-bold">Painel do Tata & Sacerdócio</h3>
                <p className="text-xs text-stone-400 max-w-xs mx-auto">
                  Acesso restrito para administração, liberação de dispositivos, emissão e registro de chaves criptografadas de clientes.
                </p>

                <div className="space-y-4 pt-2">
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Palavra-passe mestra..."
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-3 text-center text-stone-200 font-mono tracking-widest outline-none focus:border-amber-500 transition-all"
                    onKeyDown={(e) => e.key === 'Enter' && handleLogin()}
                  />

                  {error && <p className="text-red-400 text-xs font-medium">{error}</p>}

                  <button
                    onClick={handleLogin}
                    className="w-full py-3.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:brightness-110 text-black font-bold text-sm uppercase tracking-wider rounded-xl shadow-lg shadow-amber-500/20 transition-all"
                  >
                    Entrar no Painel
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-800 pb-4 pr-8">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-amber-500/10 border border-amber-500/30 rounded-xl flex items-center justify-center">
                      <ShieldCheck className="w-5 h-5 text-amber-400" />
                    </div>
                    <div>
                      <h3 className="text-lg font-serif font-bold text-stone-100 flex items-center gap-2 flex-wrap">
                        <span>Gerador & Registro Oficial de Chaves / Senhas</span>
                        <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-emerald-950/90 border border-emerald-500/50 text-emerald-300">
                          Lote V5 Blindado • Chaves Antigas Derrubadas
                        </span>
                      </h3>
                      <p className="text-[11px] text-stone-400">
                        Emita chaves vinculadas ao e-mail, consulte todas as senhas liberadas e delete quando quiser
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      onClick={handleUnlockSelf}
                      className="px-3 py-1.5 bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/40 rounded-lg text-xs font-bold text-amber-300 transition-all flex items-center gap-1.5"
                    >
                      <FlamingSevenStar size={14} showBorder={false} />
                      Liberar Meu Aparelho
                    </button>
                    <button
                      onClick={handleLogout}
                      className="px-3 py-1.5 bg-black/80 hover:bg-red-950/60 border border-red-500/50 rounded-lg text-xs font-bold text-red-200 transition-all"
                    >
                      Sair da conta (Logout)
                    </button>
                  </div>
                </div>

                {statusMessage && (
                  <div className="p-3 bg-amber-500/15 border border-amber-500/40 rounded-xl text-amber-200 text-xs font-medium text-center">
                    {statusMessage}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {onOpenTataConsultation && (
                    <div className="p-4 bg-gradient-to-r from-red-950/70 via-black to-amber-950/70 border border-amber-500/60 rounded-2xl flex flex-col justify-between gap-3 shadow-lg">
                      <div>
                        <span className="text-[10px] font-mono uppercase tracking-wider text-amber-400 font-bold block flex items-center gap-1.5">
                          <FlamingSevenStar size={14} showBorder={false} />
                          Gabinete Sacerdotal • Oráculo do Tata
                        </span>
                        <h4 className="text-sm font-serif font-bold text-stone-100 mt-0.5">
                          Atendimento & Anotação Manual
                        </h4>
                        <p className="text-[11px] text-stone-400 mt-0.5">
                          Lance as 7 caídas, edite ancestrais e grave o prontuário.
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          handleCloseModal();
                          onOpenTataConsultation();
                        }}
                        className="w-full py-2.5 bg-gradient-to-r from-amber-500 via-yellow-500 to-amber-600 hover:brightness-110 text-black font-bold text-xs rounded-xl shadow-lg shadow-amber-500/20 cursor-pointer"
                      >
                        Abrir Gabinete do Tata
                      </button>
                    </div>
                  )}

                  {onOpenBookPdfModal && (
                    <div className="p-4 bg-gradient-to-r from-amber-950/60 via-black to-red-950/50 border border-amber-500/50 rounded-2xl flex flex-col justify-between gap-3">
                      <div>
                        <span className="text-[10px] font-mono uppercase tracking-wider text-amber-400 font-bold block">
                          Exclusivo Tata Andyrá • 7 Tomos Ilustrados
                        </span>
                        <h4 className="text-sm font-serif font-bold text-stone-100 mt-0.5">
                          Livro & Grimório Completo em PDF
                        </h4>
                        <p className="text-[11px] text-stone-400 mt-0.5">
                          Exporte todo o acervo e imagens em PDF para impressão.
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          handleCloseModal();
                          onOpenBookPdfModal();
                        }}
                        className="w-full py-2.5 bg-gradient-to-r from-amber-500 to-yellow-500 hover:brightness-110 text-black font-bold text-xs rounded-xl shadow-lg cursor-pointer"
                      >
                        Fabricar Livro PDF
                      </button>
                    </div>
                  )}
                </div>

                {/* GERADOR DE NOVA CHAVE / SENHA */}
                <div className="p-4 sm:p-5 bg-zinc-900/50 border border-zinc-800 rounded-2xl space-y-4">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-mono uppercase tracking-wider text-amber-400 font-bold flex items-center gap-2">
                      <Key className="w-4 h-4" />
                      Gerar & Liberar Nova Senha / Chave de Cliente
                    </h4>
                    <span className="text-[11px] text-stone-400">
                      Salva automaticamente no registro abaixo
                    </span>
                  </div>

                  <div>
                    <label className="text-xs text-stone-300 font-semibold block mb-1.5">
                      1. E-mail do Comprador / Cliente:
                    </label>
                    <input
                      type="email"
                      value={clientEmail}
                      onChange={(e) => setClientEmail(e.target.value)}
                      placeholder="comprador@gmail.com"
                      className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-2.5 text-sm text-stone-200 focus:outline-none focus:border-amber-500 transition-colors"
                    />
                  </div>

                  <div>
                    <label className="text-xs text-stone-300 font-semibold block mb-1.5">
                      2. Selecione o Plano Adquirido:
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {(['semanal', 'mensal', 'trimestral', 'anual'] as PlanType[]).map((pId) => (
                        <button
                          key={pId}
                          type="button"
                          onClick={() => setSelectedPlan(pId)}
                          className={`py-2 px-2.5 rounded-xl border text-xs font-medium transition-all text-center ${
                            selectedPlan === pId
                              ? 'bg-amber-500/20 border-amber-500 text-amber-300 font-bold'
                              : 'bg-zinc-950 border-zinc-800 text-stone-400 hover:border-zinc-700'
                          }`}
                        >
                          {PLAN_CONFIGS[pId].name.replace('Plano ', '')}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-2 pt-1">
                    <button
                      onClick={handleGenerateKey}
                      className="flex-1 py-3 bg-amber-500 hover:bg-amber-400 text-black font-bold text-xs uppercase tracking-wider rounded-xl transition-all shadow-md flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <Key className="w-4 h-4" />
                      Gerar & Registrar Chave Vinculada ao E-mail
                    </button>
                    <button
                      onClick={handleGenerateToken}
                      title="Gera um token pré-pago e registra na lista abaixo"
                      className="py-3 px-4 bg-zinc-950 hover:bg-zinc-800 border border-zinc-700 text-stone-300 font-medium text-xs rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      Gerar Token Pré-Pago
                    </button>
                  </div>

                  {generatedKey && (
                    <div className="p-4 bg-black border border-amber-500/50 rounded-2xl space-y-3 mt-3 animate-in fade-in">
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-mono uppercase text-emerald-400 font-bold flex items-center gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Senha / Chave Gerada e Salva no Registro:
                        </span>
                        <span className="text-[10px] text-stone-400 font-mono">
                          {PLAN_CONFIGS[selectedPlan].days} dias de acesso
                        </span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 bg-zinc-950 p-3 rounded-xl border border-zinc-800">
                        <div>
                          <span className="text-[10px] font-mono uppercase text-stone-500 block">E-mail Vinculado:</span>
                          <span className="font-mono text-xs text-stone-200 font-semibold break-all">
                            {clientEmail.trim().toLowerCase() || "Token Pré-Pago (Universal)"}
                          </span>
                        </div>
                        <div className="flex items-center justify-between gap-2">
                          <div>
                            <span className="text-[10px] font-mono uppercase text-stone-500 block">Chave / Senha:</span>
                            <span className="font-mono text-sm text-amber-300 font-bold tracking-wider select-all">
                              {generatedKey}
                            </span>
                          </div>
                          <button
                            onClick={() => copyToClipboard(generatedKey, false)}
                            className="p-2 hover:bg-zinc-800 rounded-lg text-stone-300 hover:text-amber-400 transition-colors shrink-0"
                            title="Copiar Chave"
                          >
                            {copiedKey ? <CheckCircle2 className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                          </button>
                        </div>
                      </div>

                      <div className="pt-2 border-t border-zinc-900 flex justify-between items-center">
                        <span className="text-[11px] text-stone-400">Mensagem Pronta para WhatsApp:</span>
                        <button
                          onClick={() => copyToClipboard(whatsappTemplate, true)}
                          className="px-3 py-1.5 bg-emerald-950/60 border border-emerald-700/60 hover:bg-emerald-900/60 text-emerald-300 text-xs font-semibold rounded-lg transition-all flex items-center gap-1.5"
                        >
                          <Send className="w-3 h-3" />
                          {copiedMsg ? "Mensagem Copiada!" : "Copiar Texto WhatsApp"}
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                {/* REGISTRO COMPLETO DE TODAS AS SENHAS / CHAVES LIBERADAS */}
                <div className="p-4 sm:p-5 bg-zinc-900/70 border border-amber-500/30 rounded-2xl space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-800 pb-3">
                    <div>
                      <h4 className="text-sm font-serif font-bold text-amber-300 flex items-center gap-2">
                        <FileText className="w-4 h-4 text-amber-400" />
                        Registro de Senhas e Chaves Liberadas ({issuedLicenses.length})
                      </h4>
                      <p className="text-[11px] text-stone-400">
                        Histórico salvo de todos os e-mails e chaves geradas. Delete qualquer chave quando desejar.
                      </p>
                    </div>

                    {issuedLicenses.length > 0 && (
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={handleCopyAllRecords}
                          className="px-3 py-1.5 bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 text-stone-200 text-[11px] font-semibold rounded-lg transition-all flex items-center gap-1.5 cursor-pointer"
                          title="Copiar lista completa de e-mails e chaves"
                        >
                          {copiedAllRegistry ? (
                            <>
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                              <span className="text-emerald-300">Lista Copiada!</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5 text-amber-400" />
                              <span>Copiar Tudo</span>
                            </>
                          )}
                        </button>

                        {!confirmClearAll ? (
                          <button
                            type="button"
                            onClick={() => setConfirmClearAll(true)}
                            className="px-3 py-1.5 bg-red-950/60 hover:bg-red-900/70 border border-red-800/60 text-red-300 text-[11px] font-semibold rounded-lg transition-all flex items-center gap-1.5 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>Limpar Tudo</span>
                          </button>
                        ) : (
                          <div className="flex items-center gap-1.5 bg-red-950/90 border border-red-500 px-2.5 py-1 rounded-lg">
                            <span className="text-[10px] text-red-200 font-bold">Apagar todas?</span>
                            <button
                              type="button"
                              onClick={handleClearAllRecords}
                              className="px-2 py-0.5 bg-red-600 hover:bg-red-500 text-white text-[10px] font-bold rounded cursor-pointer"
                            >
                              Sim
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmClearAll(false)}
                              className="px-2 py-0.5 bg-zinc-800 text-stone-300 text-[10px] rounded cursor-pointer"
                            >
                              Não
                            </button>
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Barra de Busca no Registro */}
                  {issuedLicenses.length > 0 && (
                    <div className="relative">
                      <Search className="w-4 h-4 text-stone-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Buscar por e-mail, chave (QMB / TOK) ou plano..."
                        className="w-full bg-zinc-950 border border-zinc-800 rounded-xl pl-10 pr-4 py-2 text-xs text-stone-200 focus:outline-none focus:border-amber-500"
                      />
                    </div>
                  )}

                  {/* Lista de Chaves Geradas */}
                  {filteredLicenses.length === 0 ? (
                    <div className="text-center py-8 bg-black/40 border border-zinc-800/80 rounded-xl space-y-2">
                      <Key className="w-7 h-7 text-stone-600 mx-auto" />
                      <p className="text-xs text-stone-400 font-medium">
                        {issuedLicenses.length === 0
                          ? "Nenhuma senha/chave registrada ainda. Gere uma chave acima para salvá-la automaticamente aqui."
                          : "Nenhum registro encontrado para essa busca."}
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-2.5 max-h-[340px] overflow-y-auto pr-1">
                      {filteredLicenses.map((record, index) => (
                        <div
                          key={record.id}
                          className="p-3.5 bg-black/80 border border-zinc-800 hover:border-amber-500/40 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-all"
                        >
                          <div className="space-y-1.5 flex-1 min-w-0">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-amber-500/15 border border-amber-500/40 text-amber-300">
                                #{issuedLicenses.length - index} • {record.planName} ({record.days}d)
                              </span>
                              <span className="text-[10px] font-mono text-stone-500 flex items-center gap-1">
                                <Clock className="w-3 h-3" />
                                Gerada em {new Date(record.createdAt).toLocaleDateString('pt-BR')} às{' '}
                                {new Date(record.createdAt).toLocaleTimeString('pt-BR', {
                                  hour: '2-digit',
                                  minute: '2-digit',
                                })}
                              </span>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 pt-1">
                              {/* E-MAIL */}
                              <div className="bg-zinc-950/90 border border-zinc-800/90 rounded-lg px-3 py-2 flex items-center justify-between gap-2">
                                <div className="min-w-0">
                                  <span className="text-[9px] font-mono uppercase tracking-wider text-stone-500 block">
                                    E-mail Liberado:
                                  </span>
                                  <span className="text-xs font-mono text-stone-100 font-semibold break-all select-all">
                                    {record.email}
                                  </span>
                                </div>
                              </div>

                              {/* CHAVE / SENHA */}
                              <div className="bg-zinc-950/90 border border-amber-500/30 rounded-lg px-3 py-2 flex items-center justify-between gap-2">
                                <div className="min-w-0">
                                  <span className="text-[9px] font-mono uppercase tracking-wider text-amber-400/80 block">
                                    Chave / Senha:
                                  </span>
                                  <span className="text-xs sm:text-sm font-mono text-amber-300 font-bold tracking-wider select-all">
                                    {record.key}
                                  </span>
                                </div>
                                <button
                                  type="button"
                                  onClick={() => handleCopyRecordOnlyKey(record)}
                                  className="p-1.5 bg-zinc-900 hover:bg-zinc-800 text-stone-300 hover:text-amber-300 rounded-lg border border-zinc-700 transition-colors shrink-0 cursor-pointer"
                                  title="Copiar apenas a Chave"
                                >
                                  {copiedRegistryId === record.id ? (
                                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                                  ) : (
                                    <Copy className="w-3.5 h-3.5" />
                                  )}
                                </button>
                              </div>
                            </div>
                          </div>

                          {/* AÇÕES DO REGISTRO: COPIAR EMAIL+CHAVE, WHATSAPP E DELETAR */}
                          <div className="flex sm:flex-col items-center justify-end gap-1.5 shrink-0 border-t sm:border-t-0 pt-2 sm:pt-0 border-zinc-900">
                            <div className="flex items-center gap-1.5 w-full sm:w-auto">
                              <button
                                type="button"
                                onClick={() => handleCopyRecordKey(record)}
                                className="flex-1 sm:flex-initial px-2.5 py-1.5 bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-stone-200 text-[11px] font-medium rounded-lg transition-colors flex items-center justify-center gap-1 cursor-pointer"
                                title="Copiar E-mail + Chave"
                              >
                                <Copy className="w-3 h-3 text-amber-400" />
                                <span>{copiedRegistryId === record.id ? "Copiado!" : "E-mail+Chave"}</span>
                              </button>

                              <button
                                type="button"
                                onClick={() => handleCopyRecordWhatsapp(record)}
                                className="flex-1 sm:flex-initial px-2.5 py-1.5 bg-emerald-950/60 hover:bg-emerald-900/70 border border-emerald-700/50 text-emerald-300 text-[11px] font-medium rounded-lg transition-colors flex items-center justify-center gap-1 cursor-pointer"
                                title="Copiar mensagem pronta para WhatsApp deste cliente"
                              >
                                <Send className="w-3 h-3" />
                                <span>{copiedWhatsappId === record.id ? "Copiado!" : "WhatsApp"}</span>
                              </button>
                            </div>

                            <button
                              type="button"
                              onClick={() => handleDeleteRecord(record)}
                              className="w-full px-2.5 py-1.5 bg-red-950/70 hover:bg-red-900 border border-red-700/60 text-red-200 text-[11px] font-bold rounded-lg transition-colors flex items-center justify-center gap-1 cursor-pointer"
                              title="Deletar esta senha/chave do registro e revogar acesso"
                            >
                              <Trash2 className="w-3.5 h-3.5 text-red-400" />
                              <span>Deletar Senha</span>
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

