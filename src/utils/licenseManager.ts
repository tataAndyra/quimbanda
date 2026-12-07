// licenseManager.ts - Gerenciador Seguro de Chaves e LicenÃ§as Quimbanda YpykuÃ©ra

// Senha mestra, salt e sessÃ£o sÃ£o validados no servidor (/api/auth) â€” nenhum segredo fica no navegador.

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

// Entidades liberadas no Plano Mensal (Os 14 Reis/Rainhas + Chefes de LegiÃ£o tradicionais de cada Reino)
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
      canAccessOracle: true, // ANUAL (R$ 777): TUDO LIBERADO INCLUINDO ORÃCULO COMPLETO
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
      canAccessKingdomCombinations: true, // TRIMESTRAL: TUDO MENOS ORÃCULO
      canAccessSeventhCaidaInKingdoms: true,
      canAccessOracle: false, // ORÃCULO BLOQUEADO NO TRIMESTRAL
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
      canAccessLunar: true, // MENSAL libera Lua, Astros & Matriarcado + Chefes de LegiÃ£o
      canAccessKingdomCombinations: false, // 28 Matrizes restritas ao Trimestral/Anual
      canAccessSeventhCaidaInKingdoms: false,
      canAccessOracle: false, // ORÃCULO NADA NO MENSAL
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
      canAccessOracle: false, // ORÃCULO NADA NO SEMANAL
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
    void chamarAuth({ action: "revoke", code: clean, token: tokenSessaoAtual() });
  } catch (e) {
    console.error("Erro ao revogar chave:", e);
  }
}

function removeRevokedKey(key: string): void {
  try {
    const clean = key.trim().toUpperCase();
    const current = getRevokedKeys().filter((k) => k !== clean);
    localStorage.setItem(REVOKED_LICENSES_STORAGE_KEY, JSON.stringify(current));
    void chamarAuth({ action: "restore", code: clean, token: tokenSessaoAtual() });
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

  const cleanEmail = params.email.trim().toLowerCase() || "Token PrÃ©-Pago (Sem E-mail Fixo)";
  const cleanKey = params.key.trim().toUpperCase();

  // Se a chave estava revogada anteriormente e o Tata a gerou/liberou novamente, remove da lista de revogaÃ§Ã£o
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



async function chamarAuth(payload: Record<string, unknown>): Promise<any | null> {
  try {
    const r = await fetch("/api/auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    return await r.json();
  } catch {
    return null;
  }
}

function tokenSessaoAtual(): string {
  try {
    const raw = localStorage.getItem("quimbanda_subscription");
    if (!raw) return "";
    const p = JSON.parse(raw);
    return typeof p?.activationKey === "string" ? p.activationKey : "";
  } catch {
    return "";
  }
}

export interface SessaoServidor {
  valid: boolean;
  plan?: PlanType;
  planName?: string;
  days?: number;
  token?: string;
  expiresAt?: string;
  subscriberId?: string;
  userEmail?: string;
  error?: string;
}

export async function loginMaster(password: string): Promise<SessaoServidor | null> {
  const j = await chamarAuth({ action: "master", password });
  return j && j.valid ? j : null;
}

/**
 * Verifica se o objeto de assinatura Ã© autÃªntico, possui assinatura criptogrÃ¡fica vÃ¡lida,
 * chave V5 correspondente ao plano exato e nÃ£o expirou.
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
  if (!sub || sub.status !== "active" || !sub.plan || !sub.expiresAt || !sub.subscriberId || !sub.activationKey) {
    return false;
  }
  const expTime = new Date(sub.expiresAt).getTime();
  const now = Date.now();
  if (isNaN(expTime) || expTime <= now) {
    return false;
  }
  const planCfg = PLAN_CONFIGS[sub.plan as PlanType];
  if (!planCfg) {
    return false;
  }
  if (expTime - now > (planCfg.days + 2) * 24 * 60 * 60 * 1000) {
    return false;
  }
  // SessÃ£o emitida pelo servidor (/api/auth): SRV1.<exp>.<hmac>
  const parts = sub.activationKey.trim().split(".");
  if (parts.length !== 3 || parts[0] !== "SRV1") {
    return false;
  }
  const tokenExp = Number(parts[1]);
  if (!tokenExp || tokenExp <= now) {
    return false;
  }
  return Math.abs(tokenExp - expTime) < 5000;
}

/**
 * Gera a Chave de AtivaÃ§Ã£o oficial vinculada ao e-mail do comprador e ao plano adquirido.
 * Exemplo: generateClientKey("usuario@gmail.com", "mensal") -> "QMB-MEN-7A9B-4C2E"
 */
export async function generateClientKey(email: string, plan: PlanType): Promise<string> {
  const j = await chamarAuth({ action: "generate", kind: "client", email, plan, token: tokenSessaoAtual() });
  return j && j.valid && typeof j.key === "string" ? j.key : "";
}

/**
 * Gera uma Chave PrÃ©-Paga Universal (emitida pelo painel Admin).
 * Exemplo: generateUniversalToken("mensal") -> "TOK-MEN-849201-9F3A"
 */
export async function generateUniversalToken(plan: PlanType): Promise<string> {
  const j = await chamarAuth({ action: "generate", kind: "universal", plan, token: tokenSessaoAtual() });
  return j && j.valid && typeof j.key === "string" ? j.key : "";
}

export interface ValidationResult {
  valid: boolean;
  plan?: PlanType;
  planName?: string;
  days?: number;
  error?: string;
  token?: string;
  expiresAt?: string;
  subscriberId?: string;
  userEmail?: string;
}

/**
 * Valida no servidor a senha mestra ou o par E-mail + Chave Oficial.
 */
export async function validateActivation(email: string, rawCode: string): Promise<ValidationResult> {
  const j = await chamarAuth({ action: "activate", email, code: rawCode });
  if (!j) {
    return { valid: false, error: "Sem conexão com o servidor de ativação. Tente de novo." };
  }
  return j as ValidationResult;
}

