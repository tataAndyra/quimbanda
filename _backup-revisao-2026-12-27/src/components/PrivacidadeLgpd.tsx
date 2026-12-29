const WA = "https://wa.me/5551995749630?text=" + encodeURIComponent("Olá, Tata Andyrá! Quero falar sobre meus direitos na Privacidade/LGPD do site Quimbanda Ypykuéra.");

const secoes: Array<{ titulo: string; itens: string[] }> = [
  {
    titulo: "1. Quem é o responsável",
    itens: [
      "Este site (oraculoquimbanda.vercel.app) é mantido pela Quimbanda Ypykuéra — Família Ka'auna, representada pelo Tata Quimbanda Andyrá.",
      "Para qualquer assunto de privacidade, fale com a casa pelo WhatsApp (51) 99574-9630. É por esse canal que respondemos aos pedidos dos titulares.",
    ],
  },
  {
    titulo: "2. Quais dados tratamos",
    itens: [
      "Dados que você nos passa na consulta: nome, número de telefone e as mensagens e áudios que você envia pelo WhatsApp para agendar e receber a consulta (em áudio e escrita).",
      "Dados da assinatura: o código de ativação que você usa, o e-mail informado quando aplicável, o plano escolhido e a validade do acesso. Essas informações ficam guardadas no seu próprio navegador/aparelho para desbloquear o conteúdo comprado e no servidor apenas para conferir o código e a sessão.",
      "Dados técnicos de acesso: registros do provedor de hospedagem (endereço IP, navegador, aparelho e páginas visitadas), usados para o site funcionar e por segurança.",
      "Depoimentos: áudios de feedback enviados à casa e publicados no site com a autorização de quem enviou. Se o seu áudio estiver publicado e você quiser retirá-lo, é só pedir pelo WhatsApp.",
      "Dados sobre religião e espiritualidade: quando você pede uma consulta, trata-se de informação ligada à sua fé. Ela só é tratada a seu pedido e com o seu consentimento, apenas para realizar o atendimento.",
    ],
  },
  {
    titulo: "3. Para que usamos (finalidades)",
    itens: [
      "Realizar as consultas do Oráculo, o atendimento do Tata e da Rosa e o acompanhamento pedido.",
      "Ativar e manter os planos de acesso ao conteúdo do site.",
      "Proteger o site contra abuso, cópia indevida e acesso não autorizado.",
      "Melhorar o funcionamento e o conteúdo do site.",
      "Divulgar depoimentos de quem autorizou a publicação.",
      "Não vendemos dados pessoais e não usamos seus dados para publicidade de terceiros.",
    ],
  },
  {
    titulo: "4. Cookies e memória do seu navegador",
    itens: [
      "Não usamos cookies de publicidade ou de rastreamento de terceiros.",
      "O site guarda informações no seu navegador (memória local e cache do aplicativo) apenas para lembrar o seu plano, manter a sessão e permitir o uso offline. Você pode apagar esses dados limpando os dados do site no seu navegador — nesse caso, o plano precisará ser ativado de novo.",
    ],
  },
  {
    titulo: "5. Com quem compartilhamos",
    itens: [
      "WhatsApp (Meta): somente quando você clica nos botões de contato/agendamento ou fala com a casa por lá.",
      "Vercel: provedor de hospedagem e armazenamento onde o site e os arquivos da casa ficam guardados, apenas para o site funcionar.",
      "Autoridades: somente quando houver obrigação legal ou ordem de autoridade competente.",
    ],
  },
  {
    titulo: "6. Seus direitos (LGPD, art. 18)",
    itens: [
      "Você pode, a qualquer momento, pedir: confirmação de que tratamos seus dados; acesso a eles; correção de dados incompletos ou desatualizados; anonimização, bloqueio ou eliminação dos dados desnecessários; portabilidade; informação sobre com quem compartilhamos; e revogação do consentimento.",
      "Para exercer qualquer direito, chame no WhatsApp (51) 99574-9630. Vamos responder no prazo previsto na LGPD.",
      "Você também pode reclamar à Autoridade Nacional de Proteção de Dados (ANPD) pelo site gov.br/anpd.",
    ],
  },
  {
    titulo: "7. Segurança e guarda dos dados",
    itens: [
      "O acesso administrativo é restrito ao sacerdócio da casa, com login protegido no servidor.",
      "Guardamos os dados apenas pelo tempo necessário para prestar o atendimento, manter a assinatura e cumprir obrigações legais. Encerrado esse período — ou a seu pedido, quando a lei permitir — os dados são eliminados.",
    ],
  },
  {
    titulo: "8. Crianças e adolescentes",
    itens: [
      "O atendimento e os planos são voltados a maiores de 18 anos. Menores só devem usar com acompanhamento e autorização dos responsáveis.",
    ],
  },
  {
    titulo: "9. Mudanças nesta política",
    itens: [
      "Podemos atualizar esta página quando o site ou a lei mudarem. A versão atual é sempre a publicada aqui, com a data de atualização no topo.",
    ],
  },
];

export function PrivacidadeLgpd() {
  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div className="rounded-3xl border border-red-500/40 bg-black/75 p-6 shadow-2xl md:p-10">
        <p className="font-mono text-[11px] font-bold uppercase tracking-[.3em] text-red-300">Quimbanda Ypykuéra · Família Ka'auna</p>
        <h2 className="mt-3 font-serif text-3xl font-bold text-white md:text-4xl" style={{ textShadow: "0 3px 18px #000" }}>
          Privacidade e LGPD
        </h2>
        <p className="mt-3 text-base leading-relaxed text-stone-300">
          Como tratamos os seus dados pessoais neste site, de acordo com a Lei nº 13.709/2018 (Lei Geral de Proteção de
          Dados — LGPD). Última atualização: <strong className="text-amber-100">7 de dezembro de 2026</strong>.
        </p>
        <p className="mt-4 text-base leading-relaxed text-stone-300">
          <strong className="text-white">Resumo curto:</strong> usamos seus dados só para a consulta, o atendimento e o
          plano que você ativou. Não vendemos dados, não fazemos propaganda com eles e você pode pedir acesso ou
          exclusão a qualquer momento pelo WhatsApp{" "}
          <a className="font-semibold text-amber-200 underline underline-offset-4 hover:text-amber-100" href={WA} target="_blank" rel="noreferrer">
            (51) 99574-9630
          </a>
          .
        </p>
      </div>

      {secoes.map((s) => (
        <section key={s.titulo} className="rounded-3xl border border-red-900/50 bg-black/70 p-6 shadow-xl md:p-8">
          <h3 className="font-serif text-xl font-bold text-white md:text-2xl">{s.titulo}</h3>
          <ul className="mt-4 space-y-3">
            {s.itens.map((item) => (
              <li key={item} className="flex items-start gap-3 text-base leading-relaxed text-stone-300">
                <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-red-500" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>
      ))}

      <div className="rounded-3xl border border-amber-500/40 bg-red-950/30 p-6 text-center shadow-xl md:p-8">
        <p className="text-base leading-relaxed text-stone-200">
          Quer exercer um direito, corrigir um dado ou pedir a remoção de um depoimento?
        </p>
        <a
          href={WA}
          target="_blank"
          rel="noreferrer"
          className="mt-4 inline-block border-2 border-amber-500/80 bg-black/90 px-8 py-3 font-serif text-xs font-bold uppercase tracking-[.24em] text-amber-100 transition hover:bg-stone-900 hover:text-white"
        >
          Falar com a casa no WhatsApp
        </a>
      </div>
    </div>
  );
}
