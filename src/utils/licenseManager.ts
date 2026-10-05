// licenseManager.ts - Gerenciador Seguro de Chaves e Licenças Quimbanda Ypykuéra

// SALT V5 (Rotacionado): Derruba e invalida 100% das chaves e sessões antigas (V1/V2/V3/V4). Só novas chaves V5 registradas funcionam.
const SECRET_SALT = "QUIMBANDA_YPYKUERA_KAAUNA_SACRED_SALT_2026_V5_TOTAL_LOCKDOWN_XANDORE_777";

// ÚNICA SENHA MESTRA DE ACESSO DO SISTEMA
const MASTER_ACCESS_PASSWORD = "xandore_master";

export type PlanType = "semanal" | "mensal" | "trimestral" | "anual" | "master";

export interface PlanDetails {
  id: PlanType;
  name: string;
  days: number;
  prefix: string;
  price: number;
  formattedPrice: string;
}

// Os 14 Soberanos Principais (Rei e Rainha de cada um dos 7 Reinos) liberados no Plano Semanal
export const PRINCIPAL_KINGDOM_ENTITY_IDS = new Set<string>([
  "lucifer",
  "padilha-lira",
  "rei-almas",
  "rainha-almas",
  "rei-cruzeiros",
  "rainha-cruzeiros",
  "rei-sete-encruzilhadas",
  "rainha-sete-encruzilhadas",
  "pantera-negra",
  "rainha-matas",
  "rei-praias",
  "rainha-praias",
  "omulu",
  "rainha-cemiterio",
]);

// Entidades liberadas no Plano Mensal (Os 14 Reis/Rainhas + Chefes de Legião tradicionais de cada Reino)
export const MENSAL_EXPANDED_ENTITY_IDS = new Set<string>([
  ...Array.from(PRINCIPAL_KINGDOM_ENTITY_IDS),
  "ze-pelintra",
  "maria-navalha",
  "rei-cabare",
  "rainha-cabare",
  "tata-caveira",
  "rosa-caveira",
  "maria-quiteria",
  "maria-mulambo-lombas",
  "tranca-ruas-almas",
  "maria-padilha-almas",
  "tranca-tudo",
  "tranca-ruas-encruzilhadas",
  "maria-padilha-encruzilhadas",
  "marabo",
  "tiriri",
  "mangueira",
  "kaminaloa",
  "marinheiro",
  "exu-lodo",
  "sete-porteiras",
  "sete-catacumbas",
]);

export interface PlanPermissions {
  isSubscribed: boolean;
  isAdmin: boolean;
  planId: string;
  canAccessTreatise: boolean;
  canAccessHerbs: boolean;
  canAccessKingdomsBase: boolean;
  canAccessSymbology: boolean;
  canAccessDictionary: boolean;
  canAccessLunar: boolean;
  canAccessKingdomCombinations: boolean;
  canAccessSeventhCaidaInKingdoms: boolean;
  canAccessOracle: boolean;
  canAccessTataStudio: boolean;
  entityAccessLevel: "amostra" | "principais" | "intermediario" | "total";
  isEntityUnlocked: (entityId: string) => boolean;
}

export function getPlanPermissions(sub: {
  status?: string;
  plan?: string;
  userEmail?: string;
  subscriberId?: string;
  expiresAt?: string;
  signature?: string;
  activationKey?: string;
} | null | undefined): PlanPermissions {
  const valid = verifySubscriptionSignature(sub);
  const plan = valid && sub?.plan ? sub.plan : "free";
  const isAdmin = valid && plan === "master";

  if (isAdmin) {
    return {
      isSubscribed: true,
      isAdmin: true,
      planId: "master",
      canAccessTreatise: true,
      canAccessHerbs: true,
      canAccessKingdomsBase: true,
      canAccessSymbology: true,
      canAccessDictionary: true,
      canAccessLunar: true,
      canAccessKingdomCombinations: true,
      canAccessSeventhCaidaInKingdoms: true,
      canAccessOracle: true,
      canAccessTataStudio: true,
      entityAccessLevel: "total",
      isEntityUnlocked: () => true,
    };
  }

  if (plan === "anual") {
    return {
      isSubscribed: true,
      isAdmin: false,
      planId: "anual",
      canAccessTreatise: true,
      canAccessHerbs: true,
      canAccessKingdomsBase: true,
      canAccessSymbology: true,
      canAccessDictionary: true,
      canAccessLunar: true,
      canAccessKingdomCombinations: true,
      canAccessSeventhCaidaInKingdoms: true,
      canAccessOracle: true, // ANUAL (R$ 777): TUDO LIBERADO INCLUINDO ORÁCULO COMPLETO
      canAccessTataStudio: false,
      entityAccessLevel: "total",
      isEntityUnlocked: () => true,
    };
  }

  if (plan === "trimestral") {
    return {
      isSubscribed: true,
      isAdmin: false,
      planId: "trimestral",
      canAccessTreatise: true,
      canAccessHerbs: true,
      canAccessKingdomsBase: true,
      canAccessSymbology: true,
      canAccessDictionary: true,
      canAccessLunar: true,
      canAccessKingdomCombinations: true, // TRIMESTRAL: TUDO MENOS ORÁCULO
      canAccessSeventhCaidaInKingdoms: true,
      canAccessOracle: false, // ORÁCULO BLOQUEADO NO TRIMESTRAL
      canAccessTataStudio: false,
      entityAccessLevel: "total",
      isEntityUnlocked: () => true,
    };
  }

  if (plan === "mensal") {
    return {
      isSubscribed: true,
      isAdmin: false,
      planId: "mensal",
      canAccessTreatise: true,
      canAccessHerbs: true,
      canAccessKingdomsBase: true,
      canAccessSymbology: true,
      canAccessDictionary: true,
      canAccessLunar: true, // MENSAL libera Lua, Astros & Matriarcado + Chefes de Legião
      canAccessKingdomCombinations: false, // 28 Matrizes restritas ao Trimestral/Anual
      canAccessSeventhCaidaInKingdoms: false,
      canAccessOracle: false, // ORÁCULO NADA NO MENSAL
      canAccessTataStudio: false,
      entityAccessLevel: "intermediario",
      isEntityUnlocked: (entityId: string) => MENSAL_EXPANDED_ENTITY_IDS.has(entityId),
    };
  }

  if (plan === "semanal") {
    return {
      isSubscribed: true,
      isAdmin: false,
      planId: "semanal",
      canAccessTreatise: true,
      canAccessHerbs: true,
      canAccessKingdomsBase: true,
      canAccessSymbology: true,
      canAccessDictionary: true,
      canAccessLunar: false, // Lua & Astros requer Mensal+
      canAccessKingdomCombinations: false, // 28 Cruzamentos requer Trimestral+
      canAccessSeventhCaidaInKingdoms: false,
      canAccessOracle: false, // ORÁCULO NADA NO SEMANAL
      canAccessTataStudio: false,
      entityAccessLevel: "principais",
      isEntityUnlocked: (entityId: string) => PRINCIPAL_KINGDOM_ENTITY_IDS.has(entityId),
    };
  }

  // Modo Visitante / Gratuito
  return {
    isSubscribed: false,
    isAdmin: false,
    planId: "free",
    canAccessTreatise: false,
    canAccessHerbs: false,
    canAccessKingdomsBase: true,
    canAccessSymbology: false,
    canAccessDictionary: false,
    canAccessLunar: false,
    canAccessKingdomCombinations: false,
    canAccessSeventhCaidaInKingdoms: false,
    canAccessOracle: false,
    canAccessTataStudio: false,
    entityAccessLevel: "amostra",
    isEntityUnlocked: (entityId: string) => entityId === "rei-sete-encruzilhadas",
  };
}

export interface IssuedLicenseRecord {
  id: string;
  email: string;
  key: string;
  plan: PlanType;
  planName: string;
  days: number;
  type: "vinculada" | "token_prepago";
  createdAt: string;
  expiresAt: string;
}

const ISSUED_LICENSES_STORAGE_KEY = "qmb_issued_licenses_v5";
const REVOKED_LICENSES_STORAGE_KEY = "qmb_revoked_licenses_v5";

export function getRevokedKeys(): string[] {
  try {
    const raw = localStorage.getItem(REVOKED_LICENSES_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function addRevokedKey(key: string): void {
  try {
    const clean = key.trim().toUpperCase();
    if (!clean) return;
    const current = getRevokedKeys();
    if (!current.includes(clean)) {
      localStorage.setItem(REVOKED_LICENSES_STORAGE_KEY, JSON.stringify([...current, clean]));
    }
  } catch (e) {
    console.error("Erro ao revogar chave:", e);
  }
}

function removeRevokedKey(key: string): void {
  try {
    const clean = key.trim().toUpperCase();
    const current = getRevokedKeys().filter((k) => k !== clean);
    localStorage.setItem(REVOKED_LICENSES_STORAGE_KEY, JSON.stringify(current));
  } catch (e) {
    console.error("Erro ao restaurar chave:", e);
  }
}

export function isKeyRevoked(rawCode: string): boolean {
  const clean = rawCode.trim().toUpperCase().replace(/\s+/g, "");
  return getRevokedKeys().includes(clean);
}

export function getIssuedLicenses(): IssuedLicenseRecord[] {
  try {
    // Limpa automaticamente registros de lotes antigos (V1..V4) para manter apenas chaves V5 ativas
    localStorage.removeItem("qmb_issued_licenses_v1");
    const raw = localStorage.getItem(ISSUED_LICENSES_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed;
  } catch (e) {
    console.error("Erro ao carregar registro de chaves:", e);
    return [];
  }
}

export function saveIssuedLicense(params: {
  email: string;
  key: string;
  plan: PlanType;
  type: "vinculada" | "token_prepago";
}): IssuedLicenseRecord {
  const config = PLAN_CONFIGS[params.plan] || PLAN_CONFIGS.mensal;
  const now = new Date();
  const exp = new Date();
  exp.setDate(now.getDate() + config.days);

  const cleanEmail = params.email.trim().toLowerCase() || "Token Pré-Pago (Sem E-mail Fixo)";
  const cleanKey = params.key.trim().toUpperCase();

  // Se a chave estava revogada anteriormente e o Tata a gerou/liberou novamente, remove da lista de revogação
  removeRevokedKey(cleanKey);

  const current = getIssuedLicenses();
  // Evita duplicar exatamente a mesma chave + email; atualiza e move para o topo
  const filtered = current.filter(
    (item) => !(item.key.toUpperCase() === cleanKey && item.email.toLowerCase() === cleanEmail)
  );

  const newRecord: IssuedLicenseRecord = {
    id: `LIC-${Date.now()}-${Math.floor(1000 + Math.random() * 9000)}`,
    email: cleanEmail,
    key: cleanKey,
    plan: config.id,
    planName: config.name,
    days: config.days,
    type: params.type,
    createdAt: now.toISOString(),
    expiresAt: exp.toISOString(),
  };

  const updated = [newRecord, ...filtered];
  try {
    localStorage.setItem(ISSUED_LICENSES_STORAGE_KEY, JSON.stringify(updated));
  } catch (e) {
    console.error("Erro ao salvar chave no registro:", e);
  }
  return newRecord;
}

export function deleteIssuedLicense(id: string): IssuedLicenseRecord[] {
  const current = getIssuedLicenses();
  const target = current.find((item) => item.id === id);
  if (target?.key) {
    addRevokedKey(target.key);
  }
  const updated = current.filter((item) => item.id !== id);
  try {
    localStorage.setItem(ISSUED_LICENSES_STORAGE_KEY, JSON.stringify(updated));
  } catch (e) {
    console.error("Erro ao deletar chave do registro:", e);
  }
  return updated;
}

export function clearAllIssuedLicenses(): IssuedLicenseRecord[] {
  const current = getIssuedLicenses();
  current.forEach((item) => {
    if (item.key) addRevokedKey(item.key);
  });
  try {
    localStorage.removeItem(ISSUED_LICENSES_STORAGE_KEY);
  } catch (e) {
    console.error("Erro ao limpar registro de chaves:", e);
  }
  return [];
}

export const PLAN_CONFIGS: Record<PlanType, PlanDetails> = {
  semanal: { id: "semanal", name: "Plano Semanal", days: 7, prefix: "SEM", price: 47, formattedPrice: "R$ 47,00" },
  mensal: { id: "mensal", name: "Plano Mensal", days: 30, prefix: "MEN", price: 147, formattedPrice: "R$ 147,00" },
  trimestral: { id: "trimestral", name: "Plano Trimestral VIP", days: 90, prefix: "TRI", price: 333, formattedPrice: "R$ 333,00" },
  anual: { id: "anual", name: "Plano Anual VIP Mestre", days: 365, prefix: "ANU", price: 777, formattedPrice: "R$ 777,00" },
  master: { id: "master", name: "Acesso Mestre Sacerdotal", days: 3650, prefix: "MST", price: 0, formattedPrice: "Mestre" },
};

// Fast 32-bit FNV-1a Hash function with avalanche mixing
function hashFNV1a(str: string): number {
  let hash = 0x811c9dc5;
  for (let i = 0; i < str.length; i++) {
    hash ^= str.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
    hash ^= hash >>> 13;
    hash = Math.imul(hash, 0x5bd1e995);
    hash ^= hash >>> 15;
  }
  return hash >>> 0;
}

// Generate an 8-character hexadecimal token (format: XXXX-YYYY)
function generateHexToken(input: string, salt: string = SECRET_SALT): string {
  const h1 = hashFNV1a(`${input}:${salt}:PHASE_A`);
  const h2 = hashFNV1a(`${salt}:${input}:PHASE_B`);

  const hex1 = h1.toString(16).toUpperCase().padStart(8, "0").substring(0, 4);
  const hex2 = h2.toString(16).toUpperCase().padStart(8, "0").substring(0, 4);

  return `${hex1}-${hex2}`;
}

// Generate short 4-char checksum
function generateShortChecksum(input: string): string {
  const h = hashFNV1a(`${input}:${SECRET_SALT}:CHECKSUM`);
  return h.toString(16).toUpperCase().padStart(8, "0").substring(0, 4);
}

/**
 * Verifica exclusivamente a única senha mestra autorizada: xandore_master
 */
export function verifyMasterPassword(input: string): boolean {
  return input.trim() === MASTER_ACCESS_PASSWORD;
}

/**
 * Gera um token criptográfico interno de sessão para o Tata (Master),
 * sem expor a senha em texto puro no localStorage.
 */
export function generateMasterSessionToken(): string {
  return `MST-V5-${generateHexToken(MASTER_ACCESS_PASSWORD, SECRET_SALT)}`;
}

/**
 * Gera assinatura criptográfica de integridade para o estado de assinatura salvo no navegador,
 * impedindo adulteração manual via localStorage / DevTools.
 */
export function computeSubscriptionSignature(payload: {
  status: string;
  plan: string;
  userEmail: string;
  subscriberId: string;
  expiresAt: string;
  activationKey?: string;
}): string {
  const cleanKey = (payload.activationKey || "").trim().toUpperCase();
  const raw = `${payload.status}|${payload.plan}|${payload.userEmail.trim().toLowerCase()}|${payload.subscriberId}|${payload.expiresAt}|${cleanKey}|${SECRET_SALT}`;
  const sigA = hashFNV1a(`SIG_A:${raw}`).toString(16).toUpperCase().padStart(8, "0");
  const sigB = hashFNV1a(`SIG_B:${raw}`).toString(16).toUpperCase().padStart(8, "0");
  return `${sigA}-${sigB}`;
}

/**
 * Verifica se o objeto de assinatura é autêntico, possui assinatura criptográfica válida,
 * chave V5 correspondente ao plano exato e não expirou.
 */
export function verifySubscriptionSignature(sub: {
  status?: string;
  plan?: string;
  userEmail?: string;
  subscriberId?: string;
  expiresAt?: string;
  signature?: string;
  activationKey?: string;
} | null | undefined): boolean {
  if (
    !sub ||
    sub.status !== "active" ||
    !sub.plan ||
    !sub.expiresAt ||
    !sub.signature ||
    !sub.subscriberId ||
    !sub.activationKey
  ) {
    return false;
  }

  const expTime = new Date(sub.expiresAt).getTime();
  const now = Date.now();
  if (isNaN(expTime) || expTime <= now) {
    return false;
  }

  // Impede que um cliente altere a data de expiração para além do limite máximo do plano contratado
  const planCfg = PLAN_CONFIGS[sub.plan as PlanType];
  if (!planCfg) {
    return false;
  }
  const maxAllowedMs = (planCfg.days + 2) * 24 * 60 * 60 * 1000;
  if (expTime - now > maxAllowedMs) {
    return false;
  }

  // Verifica a assinatura de integridade do pacote completo
  const expected = computeSubscriptionSignature({
    status: sub.status,
    plan: sub.plan,
    userEmail: sub.userEmail || "",
    subscriberId: sub.subscriberId,
    expiresAt: sub.expiresAt,
    activationKey: sub.activationKey,
  });
  if (sub.signature !== expected) {
    return false;
  }

  // Revalida em tempo real a chave V5 contra o e-mail e contra o plano (impede upgrade falso de Plano Semanal para Anual/Master)
  const cleanKey = sub.activationKey.trim().toUpperCase();
  if (sub.plan === "master") {
    return cleanKey === generateMasterSessionToken();
  }

  const check = validateActivation(sub.userEmail || "", cleanKey);
  if (!check.valid || check.plan !== sub.plan) {
    return false;
  }

  return true;
}

/**
 * Gera a Chave de Ativação oficial vinculada ao e-mail do comprador e ao plano adquirido.
 * Exemplo: generateClientKey("usuario@gmail.com", "mensal") -> "QMB-MEN-7A9B-4C2E"
 */
export function generateClientKey(email: string, plan: PlanType): string {
  const cleanEmail = email.trim().toLowerCase();
  const config = PLAN_CONFIGS[plan] || PLAN_CONFIGS.mensal;
  const hashPart = generateHexToken(`${cleanEmail}:${plan}`, SECRET_SALT);
  return `QMB-${config.prefix}-${hashPart}`;
}

/**
 * Gera uma Chave Pré-Paga Universal (emitida pelo painel Admin).
 * Exemplo: generateUniversalToken("mensal") -> "TOK-MEN-849201-9F3A"
 */
export function generateUniversalToken(plan: PlanType): string {
  const config = PLAN_CONFIGS[plan] || PLAN_CONFIGS.mensal;
  const randomSeed = Math.floor(100000 + Math.random() * 900000).toString();
  const base = `TOK-${config.prefix}-${randomSeed}`;
  const checksum = generateShortChecksum(base);
  return `${base}-${checksum}`;
}

export interface ValidationResult {
  valid: boolean;
  plan?: PlanType;
  planName?: string;
  days?: number;
  error?: string;
}

/**
 * Valida de forma criptográfica se a Senha Mestra (xandore_master) ou o par E-mail + Chave Oficial são legítimos.
 * REJEITA qualquer outra senha, chave aleatória, código inventado ou e-mail sem correspondência exata.
 */
export function validateActivation(email: string, rawCode: string): ValidationResult {
  const cleanEmail = email.trim().toLowerCase();
  const trimmedRawCode = rawCode.trim();

  // 1. Verificação da ÚNICA Senha Mestra de Acesso: xandore_master
  if (verifyMasterPassword(trimmedRawCode)) {
    return {
      valid: true,
      plan: "master",
      planName: "Acesso Mestre Sacerdotal",
      days: 3650,
    };
  }

  const cleanCode = trimmedRawCode.toUpperCase().replace(/\s+/g, "");

  // 2. Validação de formato de E-mail para chaves de clientes
  if (!cleanEmail) {
    return { valid: false, error: "Por favor, digite seu e-mail de compra/cadastro." };
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(cleanEmail)) {
    return { valid: false, error: "Formato de e-mail inválido (ex: seuemail@gmail.com)." };
  }

  // 3. Validação de presença da Chave
  if (!cleanCode) {
    return { valid: false, error: "Por favor, digite sua Chave de Ativação oficial." };
  }

  // 3.5. Verificação se a chave foi deletada/revogada pelo Tata no registro
  if (isKeyRevoked(cleanCode)) {
    return {
      valid: false,
      error: "Esta chave/senha foi revogada ou excluída pelo administrador. Solicite uma nova chave ao suporte.",
    };
  }

  // 4. Verificação de Chave Vinculada ao E-mail (QMB-PREFIX-XXXX-YYYY)
  const qmbPattern = /^QMB-(SEM|MEN|TRI|ANU|MST)-([A-F0-9]{4})-([A-F0-9]{4})$/;
  const qmbMatch = cleanCode.match(qmbPattern);

  if (qmbMatch) {
    const prefix = qmbMatch[1];
    const planEntry = Object.values(PLAN_CONFIGS).find((p) => p.prefix === prefix);
    if (!planEntry) {
      return { valid: false, error: "Prefixo de plano inválido na chave." };
    }

    const expectedKey = generateClientKey(cleanEmail, planEntry.id);
    if (cleanCode === expectedKey) {
      return {
        valid: true,
        plan: planEntry.id,
        planName: planEntry.name,
        days: planEntry.days,
      };
    } else {
      return {
        valid: false,
        error: "Chave antiga revogada ou e-mail incorreto. Solicite sua nova chave atualizada ao Tata.",
      };
    }
  }

  // 5. Verificação de Chave Pré-Paga Universal (TOK-PREFIX-NUMEROS-CHECKSUM)
  const tokPattern = /^TOK-(SEM|MEN|TRI|ANU|MST)-(\d{6})-([A-F0-9]{4})$/;
  const tokMatch = cleanCode.match(tokPattern);

  if (tokMatch) {
    const prefix = tokMatch[1];
    const seed = tokMatch[2];
    const providedChecksum = tokMatch[3];

    const planEntry = Object.values(PLAN_CONFIGS).find((p) => p.prefix === prefix);
    if (!planEntry) {
      return { valid: false, error: "Prefixo de plano inválido no token." };
    }

    const base = `TOK-${prefix}-${seed}`;
    const expectedChecksum = generateShortChecksum(base);

    if (providedChecksum === expectedChecksum) {
      return {
        valid: true,
        plan: planEntry.id,
        planName: `${planEntry.name} (Token Pré-Pago)`,
        days: planEntry.days,
      };
    } else {
      return { valid: false, error: "Token pré-pago inválido ou corrompido." };
    }
  }

  // Nenhuma das validações passou: rejeita categoricamente
  return {
    valid: false,
    error: "Chave ou senha de acesso inválida. Acesso negado.",
  };
}

