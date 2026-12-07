import React, { useState, useEffect } from "react";
import {
  ShieldCheck,
  CheckCircle2,
  QrCode,
  Copy,
  Clock,
  Zap,
  Lock,
  Unlock,
  AlertCircle,
  X,
  CreditCard,
  RefreshCw,
  Award,
  Key
} from "lucide-react";
import { FlamingSevenStar } from './FlamingSevenStar';
import {
  validateActivation,
  verifyMasterPassword,
  computeSubscriptionSignature,
  verifySubscriptionSignature,
  generateMasterSessionToken,
} from "../utils/licenseManager";

export interface SubscriptionState {
  status: "active" | "expired" | "demo" | "inactive";
  plan: "semanal" | "mensal" | "trimestral" | "anual" | "master" | "free" | "free_trial";
  planName: string;
  expiresAt: string; // ISO date string
  userEmail: string;
  subscriberId: string;
  signature?: string;
  activationKey?: string;
}

interface SubscriptionModalProps {
  isOpen: boolean;
  onClose: () => void;
  subscription: SubscriptionState;
  onUpdateSubscription: (newSub: SubscriptionState) => void;
  forceLockScreen?: boolean;
}

export const PLAN_OPTIONS = [
  {
    id: "semanal",
    name: "Plano Semanal",
    price: 47,
    formattedPrice: "R$ 47,00",
    periodLabel: "por 7 dias",
    badge: "Estudo Base",
    badgeColor: "bg-stone-800 text-amber-300 border-amber-500/40",
    description: "Acesso inicial por 7 dias aos fundamentos teóricos, ervas, línguas e apenas aos Reis e Rainhas principais de cada Reino.",
    days: 7,
    whatsappUrl:
      "https://wa.me/5551995749630?text=Ol%C3%A1%20Tata%20Andyr%C3%A1%2C%20desejo%20adquirir%20o%20*Plano%20Semanal%20(R%24%2047%2C00)*%20do%20Grim%C3%B3rio%20Quimbanda%20Ypyku%C3%A9ra%20e%20receber%20minha%20chave%20de%20acesso!",
    features: [
      "Tratado Sagrado, Simbologia & Arte Ancestral",
      "Guia de Ervas Sagradas & Dicionário de Línguas Ancestrais",
      "Os 7 Reinos (Estrutura Base)",
      "Entidades: APENAS os 14 Soberanos Principais (Rei e Rainha de cada Reino)",
    ],
    restrictions: [
      "Sem Oráculo das 7 Caídas",
      "Sem Lua/Astros, sem 28 Cruzamentos e sem demais Falanges",
    ],
  },
  {
    id: "mensal",
    name: "Plano Mensal",
    price: 147,
    formattedPrice: "R$ 147,00",
    periodLabel: "por 30 dias",
    badge: "Intermediário",
    badgeColor: "bg-amber-500/20 text-amber-300 border-amber-500/50",
    description: "Libera tudo do Semanal + Lua, Astros, Horas Planetárias, Matriarcado e Chefes de Legião tradicionais.",
    days: 30,
    whatsappUrl:
      "https://wa.me/5551995749630?text=Ol%C3%A1%20Tata%20Andyr%C3%A1%2C%20desejo%20adquirir%20o%20*Plano%20Mensal%20(R%24%20147%2C00)*%20do%20Grim%C3%B3rio%20Quimbanda%20Ypyku%C3%A9ra%20e%20receber%20minha%20chave%20de%20acesso!",
    features: [
      "Tudo do Semanal (Tratado, Ervas, 7 Reinos, Simbologia e Línguas)",
      "LIBERADO: Lua, Astros, Horas Planetárias, Numerologia & Matriarcado",
      "Entidades Ampliadas: Soberanos + Principais Chefes de Legião (32 Guardiões)",
      "30 dias de estudo contínuo",
    ],
    restrictions: [
      "Sem Oráculo das 7 Caídas (Oráculo bloqueado)",
      "Sem Simulador dos 28 Cruzamentos e sem Catálogo Total das 49 Falanges",
    ],
  },
  {
    id: "trimestral",
    name: "Plano Trimestral VIP",
    price: 333,
    formattedPrice: "R$ 333,00",
    periodLabel: "por 90 dias",
    badge: "Tudo Menos Oráculo",
    badgeColor: "bg-gradient-to-r from-purple-500/30 to-amber-500/30 text-amber-300 border-purple-400/60 font-bold",
    description: "TUDO LIBERADO NO ACERVO DE ESTUDO (MENOS O ORÁCULO) + JOGO BÔNUS PARA DESCOBRIR SUAS ENTIDADES!",
    days: 90,
    whatsappUrl:
      "https://wa.me/5551995749630?text=Ol%C3%A1%20Tata%20Andyr%C3%A1%2C%20desejo%20adquirir%20o%20*Plano%20Trimestral%20VIP%20(R%24%20333%2C00)*%20do%20Grim%C3%B3rio%20Quimbanda%20Ypyku%C3%A9ra%20e%20receber%20minha%20chave%20de%20acesso!",
    features: [
      "BÔNUS EXCLUSIVO: Jogo Sagrado para Revelação das suas Entidades (Exu e Pombagira)",
      "100% de Todo o Acervo de Estudo: Tratado, Ervas, Línguas, Simbologia e Lua/Astros",
      "TODAS as Entidades Ancestrais dos 7 Reinos e 49 Povos Liberadas",
      "Simulador das 28 Matrizes de Cruzamento & Estudo das 7 Caídas nos Reinos",
    ],
    restrictions: [
      "Não inclui o Oráculo Interativo das 7 Caídas (Exclusivo do Anual 777)",
    ],
  },
  {
    id: "anual",
    name: "Plano Anual VIP 777",
    price: 777,
    formattedPrice: "R$ 777,00",
    periodLabel: "por 365 dias • Acesso Total",
    badge: "TUDO + ORÁCULO 777",
    badgeColor: "bg-gradient-to-r from-amber-500/40 to-red-500/40 text-amber-200 border-amber-400 font-bold",
    highlight: true,
    description: "LIBERAÇÃO 100% TOTAL: ORÁCULO SAGRADO DAS 7 CAÍDAS COMPLETO + TODO O ACERVO + JOGO AO VIVO COM O TATA ANDYRÁ!",
    days: 365,
    whatsappUrl:
      "https://wa.me/5551995749630?text=Ol%C3%A1%20Tata%20Andyr%C3%A1%2C%20desejo%20adquirir%20o%20*Plano%20Anual%20VIP%20777%20(R%24%20777%2C00)*%20com%20Or%C3%A1culo%20Completo%20e%20receber%20minha%20chave%20de%20acesso!",
    features: [
      "EXCLUSIVO ANUAL 777: Oráculo Sagrado das 7 Caídas Completo & Mesa de Jogo Interativa",
      "BÔNUS SAGRADO: 1 Jogo de Oráculo Completo ao vivo com Tata Quimbanda Andyrá",
      "Exame Total de cada Caída: 7ª Caída (Raiz Ancestral), Personalidade, Padês, Ebós e Firmezas",
      "100% de Todo o Grimório, 7 Reinos, 28 Cruzamentos, Todas as Entidades, Ervas e Dicionário",
    ],
    restrictions: [],
  },
];

export const SubscriptionModal: React.FC<SubscriptionModalProps> = ({
  isOpen,
  onClose,
  subscription,
  onUpdateSubscription,
  forceLockScreen = false,
}) => {
  const [selectedPlanId, setSelectedPlanId] = useState<string>("mensal");
  const [checkoutStep, setCheckoutStep] = useState<"plans" | "activate">("plans");
  const [activationCode, setActivationCode] = useState<string>("");
  const [activationEmail, setActivationEmail] = useState<string>("");
  const [activationError, setActivationError] = useState<string>("");
  const [activationSuccess, setActivationSuccess] = useState<string>("");
  const [isValidating, setIsValidating] = useState<boolean>(false);

  const selectedPlan = PLAN_OPTIONS.find((p) => p.id === selectedPlanId) || PLAN_OPTIONS[1];

  if (!isOpen && !forceLockScreen) return null;

  const isSubscriptionActive = verifySubscriptionSignature(subscription);

  const handleResetToFree = () => {
    const freeSub: SubscriptionState = {
      status: "inactive",
      plan: "free",
      planName: "Acesso Gratuito (Limitado)",
      expiresAt: new Date().toISOString(),
      userEmail: "",
      subscriberId: "GRATIS",
    };
    onUpdateSubscription(freeSub);
    setActivationSuccess("Plano redefinido para o Modo Gratuito (Limitado). Todos os bloqueios da 7ª Caída e do Oráculo foram reativados com sucesso.");
    setTimeout(() => {
      onClose();
    }, 1200);
  };

  const handleValidateActivation = () => {
    setActivationError("");
    setActivationSuccess("");
    const rawCode = activationCode.trim();
    const isMasterPwd = verifyMasterPassword(rawCode);
    const cleanEmail = isMasterPwd
      ? (activationEmail.trim().toLowerCase() || "tata@quimbandaypykuera.com")
      : activationEmail.trim().toLowerCase();
    const cleanCode = isMasterPwd ? rawCode : rawCode.toUpperCase();

    // 1. Email validation (Obrigatório exceto quando usando a senha mestra xandore_master)
    if (!isMasterPwd) {
      if (!cleanEmail) {
        setActivationError("Por favor, digite seu E-mail de compra/cadastro (obrigatório).");
        return;
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(cleanEmail)) {
        setActivationError("Por favor, digite um e-mail válido (ex: seuemail@gmail.com).");
        return;
      }
    }

    // 2. Code validation (Obrigatório)
    if (!cleanCode) {
      setActivationError("Por favor, digite sua Chave de Ativação oficial.");
      return;
    }

    setIsValidating(true);

    setTimeout(() => {
      setIsValidating(false);

      // Validação Criptográfica Rigorosa
      const result = validateActivation(cleanEmail, cleanCode);

      if (!result.valid || !result.plan) {
        setActivationError(result.error || "Chave ou e-mail inválido. O acesso foi negado.");
        return;
      }

      const now = new Date();
      const days = result.days || 30;
      const futureDate = new Date();
      futureDate.setDate(now.getDate() + days);
      const expiresAt = futureDate.toISOString();
      const subscriberId = isMasterPwd
        ? "MASTER-SACERDOTAL-777"
        : cleanCode.startsWith("TOK-")
        ? cleanCode
        : "QMB-" + Math.floor(1000 + Math.random() * 9000);

      const sessionActivationKey = isMasterPwd
        ? generateMasterSessionToken()
        : cleanCode.trim().toUpperCase();

      const signature = computeSubscriptionSignature({
        status: "active",
        plan: result.plan,
        userEmail: cleanEmail,
        subscriberId,
        expiresAt,
        activationKey: sessionActivationKey,
      });

      const updatedSub: SubscriptionState = {
        status: "active",
        plan: result.plan,
        planName: result.planName || "Plano Ativo",
        expiresAt,
        userEmail: cleanEmail,
        subscriberId,
        signature,
        activationKey: sessionActivationKey,
      };

      onUpdateSubscription(updatedSub);
      setActivationSuccess(`Acesso validado e liberado com sucesso para ${cleanEmail}!`);
      setTimeout(() => {
        onClose();
      }, 1500);
    }, 600);
  };

  const daysLeft = () => {
    if (!subscription.expiresAt) return 0;
    const diff = new Date(subscription.expiresAt).getTime() - new Date().getTime();
    return Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)));
  };

  return (
    <div className="fixed inset-0 z-[99990] flex items-center justify-center p-2 sm:p-4 bg-black/90 backdrop-blur-md overflow-y-auto animate-fadeIn select-none">
      <div className="relative w-full max-w-5xl bg-slate-950 border border-amber-500/40 rounded-3xl shadow-2xl shadow-red-950/60 overflow-hidden my-auto max-h-[95vh] flex flex-col">
        
        {/* Top Glow & Close Button */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-red-600 via-amber-500 to-red-600" />
        
        {!forceLockScreen && (
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-20 p-2 text-slate-400 hover:text-white bg-slate-900/80 rounded-full border border-slate-800 hover:border-slate-700 transition-all"
            title="Fechar"
          >
            <X className="w-5 h-5" />
          </button>
        )}

        {/* Modal Header */}
        <div className="p-6 md:p-8 bg-gradient-to-b from-red-950/40 via-slate-950 to-slate-950 text-center relative border-b border-slate-800/80">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-semibold uppercase tracking-wider mb-3">
            <FlamingSevenStar size={14} showBorder={false} />
            Planos de Assinatura & Acesso Seguro
          </div>
          
          <h2 className="text-2xl md:text-3xl font-serif text-amber-100 font-bold mb-2">
            {forceLockScreen ? "Acesso Restrito ao Conteúdo Sagrado" : "Escolha Seu Plano de Acesso"}
          </h2>
          <p className="text-slate-400 text-xs md:text-sm max-w-2xl mx-auto leading-relaxed">
            Libere o Oráculo das 7 Caídas, os 7 Reinos da Quimbanda, Botânica Oculta e todo o acervo sagrado. Para adquirir seu plano e receber sua Chave de Acesso, fale diretamente pelo WhatsApp: <strong className="text-emerald-400">(51) 99574-9630</strong>.
          </p>

          {/* Current Status Pill if Active */}
          {isSubscriptionActive && (
            <div className="mt-4 inline-flex items-center gap-3 px-4 py-2 bg-emerald-950/80 border border-emerald-500/50 rounded-xl text-emerald-300 text-xs font-medium">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Assinatura Ativa: <strong>{subscription.planName}</strong> ({daysLeft()} dias restantes)</span>
            </div>
          )}
        </div>

        {/* Modal Body with Y-Overflow Scroll */}
        <div className="p-4 md:p-6 overflow-y-auto flex-1">
          {checkoutStep === "plans" ? (
            <div>
              {/* Plans Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                {PLAN_OPTIONS.map((plan) => {
                  const isSelected = selectedPlanId === plan.id;
                  return (
                    <div
                      key={plan.id}
                      onClick={() => setSelectedPlanId(plan.id)}
                      className={`relative cursor-pointer rounded-2xl p-4 sm:p-5 border transition-all flex flex-col justify-between ${
                        isSelected
                          ? "bg-slate-900 border-amber-500 shadow-xl shadow-amber-500/10 ring-1 ring-amber-500/50 scale-[1.01]"
                          : "bg-slate-900/40 border-slate-800 hover:border-slate-700 hover:bg-slate-900/70"
                      }`}
                    >
                      {plan.highlight && (
                        <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 bg-gradient-to-r from-amber-500 to-amber-600 text-black text-[10px] font-bold rounded-full shadow-lg uppercase tracking-wider whitespace-nowrap">
                          Mais Escolhido
                        </div>
                      )}

                      <div>
                        {/* Plan Header */}
                        <div className="flex items-center justify-between mb-2 gap-1">
                          <span className={`text-[10px] px-2.5 py-0.5 rounded-full border font-semibold ${plan.badgeColor}`}>
                            {plan.badge}
                          </span>
                          <input
                            type="radio"
                            name="plan"
                            checked={isSelected}
                            onChange={() => setSelectedPlanId(plan.id)}
                            className="accent-amber-500 w-4 h-4 cursor-pointer"
                          />
                        </div>

                        <h3 className="text-base font-bold text-slate-100 font-serif mb-1">{plan.name}</h3>
                        <p className="text-xs text-slate-300 mb-3 min-h-[3rem] leading-snug">{plan.description}</p>

                        {/* Price */}
                        <div className="mb-4">
                          <span className="text-2xl font-black text-amber-400">{plan.formattedPrice}</span>
                          <span className="text-[11px] text-slate-400 block mt-0.5">{plan.periodLabel}</span>
                        </div>

                        {/* Features list */}
                        <ul className="space-y-2 mb-3 border-t border-slate-800/80 pt-3">
                          {plan.features.map((feat, idx) => (
                            <li key={idx} className="flex items-start gap-2 text-xs text-slate-300">
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>

                        {/* Restrictions list */}
                        {plan.restrictions && plan.restrictions.length > 0 && (
                          <ul className="space-y-1.5 mb-4 border-t border-red-900/30 pt-2.5 bg-red-950/20 p-2.5 rounded-xl">
                            {plan.restrictions.map((rest, idx) => (
                              <li key={idx} className="flex items-start gap-2 text-[11px] text-red-300/90">
                                <Lock className="w-3.5 h-3.5 text-red-400 shrink-0 mt-0.5" />
                                <span>{rest}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>

                      <div className="space-y-2 pt-2">
                        <a
                          href={plan.whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="w-full py-3 px-4 rounded-xl font-bold text-xs tracking-wider transition-all flex items-center justify-center gap-2 bg-gradient-to-r from-emerald-500 via-emerald-400 to-teal-500 hover:brightness-110 text-slate-950 shadow-lg shadow-emerald-500/20 uppercase"
                        >
                          <Zap className="w-4 h-4 fill-black text-black" />
                          COMPRAR NO WHATSAPP ({plan.formattedPrice})
                        </a>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Bottom Navigation & Activation Trigger */}
              <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
                <div className="flex items-center gap-3">
                  <ShieldCheck className="w-5 h-5 text-amber-400 shrink-0" />
                  <span>
                    <strong>Deseja adquirir um plano?</strong> Pagamento e liberação de chaves direto no WhatsApp:{" "}
                    <a
                      href="https://wa.me/5551995749630?text=Ol%C3%A1%20Tata%20Andyr%C3%A1%2C%20desejo%20adquirir%20um%20plano%20de%20acesso%20ao%20Grim%C3%B3rio%20Quimbanda%20Ypyku%C3%A9ra!"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-emerald-400 font-bold underline hover:text-emerald-300"
                    >
                      (51) 99574-9630
                    </a>
                  </span>
                </div>
                
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setCheckoutStep("activate")}
                    className="px-4 py-2 bg-amber-500/20 text-amber-300 border border-amber-500/40 rounded-xl hover:bg-amber-500/30 font-semibold whitespace-nowrap flex items-center gap-1.5 transition-colors"
                  >
                    <Key className="w-4 h-4 text-amber-400" />
                    Já paguei / Ativar com Código
                  </button>

                  {isSubscriptionActive && (
                    <div className="flex items-center gap-2">
                      <button
                        onClick={handleResetToFree}
                        className="px-3 py-2 bg-red-950/60 hover:bg-red-900/80 text-red-300 border border-red-800/60 rounded-xl text-xs font-medium whitespace-nowrap transition-colors"
                        title="Redefinir para testar telas de bloqueio e paywall"
                      >
                        <Lock className="w-3.5 h-3.5 inline mr-1" />
                        Testar Bloqueios (Modo Gratuito)
                      </button>

                      <button
                        onClick={onClose}
                        className="px-4 py-2 bg-slate-800 text-slate-300 rounded-xl hover:bg-slate-700 font-medium whitespace-nowrap"
                      >
                        Continuar Usando
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ) : (
            /* Activation Key Screen */
            <div className="max-w-xl mx-auto py-4">
              <button
                onClick={() => setCheckoutStep("plans")}
                className="text-xs text-amber-400 hover:underline mb-4 inline-flex items-center gap-1 font-medium"
              >
                ← Voltar para a tabela de planos
              </button>

              <div className="bg-slate-900 border border-amber-500/40 rounded-2xl p-6 sm:p-8 shadow-2xl text-center relative space-y-6">
                <div className="w-12 h-12 bg-amber-500/10 border border-amber-500/30 rounded-full flex items-center justify-center mx-auto">
                  <Key className="w-6 h-6 text-amber-400" />
                </div>

                <div className="space-y-1">
                  <h3 className="text-xl font-bold font-serif text-amber-300">Autenticação & Ativação Segura</h3>
                  <p className="text-xs text-slate-400 max-w-sm mx-auto">
                    Digite seu e-mail de compra e sua chave/código oficial para liberar seu acesso no dispositivo.
                  </p>
                </div>

                <div className="space-y-4 text-left">
                  <div>
                    <label className="text-xs text-slate-300 font-semibold block mb-1.5 flex items-center justify-between">
                      <span>1. Seu E-mail de Compra / Cadastro:</span>
                      <span className="text-[10px] text-amber-400 font-bold uppercase tracking-wider">Obrigatório</span>
                    </label>
                    <input
                      type="email"
                      value={activationEmail}
                      onChange={(e) => setActivationEmail(e.target.value)}
                      placeholder="exemplo@gmail.com"
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-slate-100 placeholder-slate-600 focus:outline-none focus:border-amber-500 transition-colors"
                      onKeyDown={(e) => e.key === "Enter" && handleValidateActivation()}
                    />
                  </div>

                  <div>
                    <label className="text-xs text-slate-300 font-semibold block mb-1.5 flex items-center justify-between">
                      <span>2. Chave de Ativação Oficial:</span>
                      <span className="text-[10px] text-amber-400 font-bold uppercase tracking-wider">Obrigatório</span>
                    </label>
                    <input
                      type="text"
                      value={activationCode}
                      onChange={(e) => setActivationCode(e.target.value)}
                      placeholder="Ex: QMB-MEN-XXXX-YYYY ou TOK-MEN-XXXXXX-YYYY"
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm font-mono text-amber-300 uppercase tracking-wider placeholder-slate-600 focus:outline-none focus:border-amber-500 transition-colors"
                      onKeyDown={(e) => e.key === "Enter" && handleValidateActivation()}
                    />
                  </div>

                  <div className="p-2.5 bg-slate-950/80 border border-slate-800/80 rounded-xl text-[11px] text-slate-400 flex items-start gap-2">
                    <ShieldCheck className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                    <span>Acesso pessoal e intransferível vinculado com segurança ao seu e-mail e dispositivo.</span>
                  </div>

                  {activationError && (
                    <div className="p-3 bg-red-950/60 border border-red-800/60 rounded-xl text-red-300 text-xs flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
                      <span>{activationError}</span>
                    </div>
                  )}

                  {activationSuccess && (
                    <div className="p-3 bg-emerald-950/60 border border-emerald-800/60 rounded-xl text-emerald-300 text-xs flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>{activationSuccess}</span>
                    </div>
                  )}

                  <button
                    onClick={handleValidateActivation}
                    disabled={isValidating}
                    className="w-full py-3.5 px-6 bg-gradient-to-r from-amber-500 via-amber-400 to-amber-600 hover:brightness-110 text-black font-bold text-sm rounded-xl shadow-lg shadow-amber-500/20 transition-all flex items-center justify-center gap-2 uppercase tracking-wider"
                  >
                    {isValidating ? (
                      <>
                        <RefreshCw className="w-4 h-4 animate-spin" />
                        Validando Autenticação...
                      </>
                    ) : (
                      <>
                        <Unlock className="w-4 h-4" />
                        VALIDAR E LIBERAR ACESSO
                      </>
                    )}
                  </button>

                  {/* Direct WhatsApp Support */}
                  <div className="pt-2 text-center border-t border-slate-800/80">
                    <p className="text-[11px] text-slate-400 mb-2">
                      Comprou no Pix direto ou precisa de auxílio com sua chave?
                    </p>
                    <a
                      href="https://wa.me/5551995749630?text=Ol%C3%A1%2C%20gostaria%20de%20ativar%20meu%20acesso%20ao%20Grim%C3%B3rio%20Quimbanda%20Ypyku%C3%A9ra!"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-950/60 hover:bg-emerald-900/80 border border-emerald-500/40 text-emerald-300 rounded-xl text-xs font-semibold transition-all"
                    >
                      <span>Suporte WhatsApp: (51) 99574-9630</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
