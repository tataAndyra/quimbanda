export interface HandlerEvent {
  httpMethod: string;
  headers: Record<string, string | undefined>;
  body: string | null;
  queryStringParameters?: Record<string, string | undefined>;
}

export interface HandlerResponse {
  statusCode: number;
  headers?: Record<string, string>;
  body: string;
}

export type Handler = (event: HandlerEvent, context?: any) => Promise<HandlerResponse>;

// Secret salt matching licenseManager.ts
const SECRET_SALT = "QUIMBANDA_YPYKUERA_KAAUNA_SACRED_SALT_2026_SECRET_999_XANDORE";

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

function generateHexToken(input: string, salt: string = SECRET_SALT): string {
  const h1 = hashFNV1a(`${input}:${salt}:PHASE_A`);
  const h2 = hashFNV1a(`${salt}:${input}:PHASE_B`);
  const hex1 = h1.toString(16).toUpperCase().padStart(8, "0").substring(0, 4);
  const hex2 = h2.toString(16).toUpperCase().padStart(8, "0").substring(0, 4);
  return `${hex1}-${hex2}`;
}

const PLAN_PREFIXES: Record<string, string> = {
  semanal: "SEM",
  mensal: "MEN",
  trimestral: "TRI",
  anual: "ANU",
  master: "MST",
};

export function generateClientKey(email: string, plan: string): string {
  const cleanEmail = email.trim().toLowerCase();
  const prefix = PLAN_PREFIXES[plan] || "MEN";
  const hashPart = generateHexToken(`${cleanEmail}:${plan}`, SECRET_SALT);
  return `QMB-${prefix}-${hashPart}`;
}

export const handler: Handler = async (event: HandlerEvent, context?: any) => {
  // Allow CORS
  const headers = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers": "Content-Type, Authorization",
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Content-Type": "application/json",
  };

  if (event.httpMethod === "OPTIONS") {
    return { statusCode: 200, headers, body: JSON.stringify({ message: "OK" }) };
  }

  if (event.httpMethod === "GET") {
    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({
        status: "online",
        service: "Webhook Kiwify - Quimbanda Ypykuéra",
        timestamp: new Date().toISOString(),
      }),
    };
  }

  if (event.httpMethod !== "POST") {
    return {
      statusCode: 405,
      headers,
      body: JSON.stringify({ error: "Method Not Allowed" }),
    };
  }

  try {
    const rawBody = event.body || "{}";
    const data = JSON.parse(rawBody);

    console.log("Kiwify Webhook Payload Recebido:", JSON.stringify(data));

    // Extract customer and order info
    const customerEmail = data.Customer?.email || data.customer?.email || data.email;
    const orderStatus = (data.order_status || data.status || "").toLowerCase();
    const productName = (data.Product?.product_name || data.product_name || "").toLowerCase();
    const orderId = data.order_id || data.id || "KW-" + Date.now();

    if (!customerEmail) {
      return {
        statusCode: 400,
        headers,
        body: JSON.stringify({ error: "Email do cliente não encontrado no payload." }),
      };
    }

    // Determine plan type
    let plan = "mensal";
    let days = 30;

    if (productName.includes("semanal") || productName.includes("7 dias") || productName.includes("15")) {
      plan = "semanal";
      days = 7;
    } else if (productName.includes("trimestral") || productName.includes("90 dias") || productName.includes("120")) {
      plan = "trimestral";
      days = 90;
    } else if (productName.includes("anual") || productName.includes("365") || productName.includes("360") || productName.includes("mestre")) {
      plan = "anual";
      days = 365;
    } else {
      plan = "mensal";
      days = 30;
    }

    const cleanEmail = customerEmail.trim().toLowerCase();
    const activationKey = generateClientKey(cleanEmail, plan);

    const isApproved =
      orderStatus === "paid" ||
      orderStatus === "approved" ||
      orderStatus === "completed" ||
      orderStatus === "" ||
      orderStatus === "active";

    console.log(`Cliente processado: ${cleanEmail} | Plano: ${plan} | Chave: ${activationKey} | Status: ${orderStatus}`);

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({
        success: true,
        orderId,
        customerEmail: cleanEmail,
        plan,
        days,
        activationKey,
        isApproved,
        message: "Webhook da Kiwify processado com sucesso!",
      }),
    };
  } catch (err) {
    console.error("Erro ao processar Webhook Kiwify:", err);
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({ error: "Erro interno ao processar webhook." }),
    };
  }
};
