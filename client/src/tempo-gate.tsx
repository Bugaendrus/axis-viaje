import { createContext, useContext, useState, type ReactNode } from "react";
import { GhostButton, GoldButton } from "./ui";

// ---------------------------------------------------------------------------
// Área do tempo livre para cadastrados (decisão de Adelci, 26/12/2026):
// a caixa "Clima e maré" do Radar e a observação sazonal de clima são a
// área do tempo da Axis Viaje. Quem tem cadastro vê sempre, sem limite.
// O visitante vê o conteúdo inteiro UMA vez; na visita seguinte, no lugar
// do conteúdo, encontra o convite claro ao cadastro gratuito. A pesquisa
// de viagens continua totalmente aberta — nada aqui toca nela.
//
// A contagem não identifica ninguém: é só uma marca no aparelho
// (localStorage "axis-viaje-tempo-visto" = "1"), sem nome, sem código de
// visitante, sem enviar nada ao servidor. Apagar os dados do navegador
// zera a marca — é o comportamento esperado de um convite, não de uma
// trava. Se o armazenamento estiver indisponível (modo privado), a área
// abre: ninguém é punido por uma limitação do navegador.
//
// "Uma vez" = uma visita (abertura do app): dentro da mesma abertura, a
// caixa do Radar e as observações nos cartões mostram o conteúdo inteiro
// quantas vezes a pessoa olhar; a marca é gravada já nessa primeira
// abertura, então a próxima abertura sem cadastro mostra o convite.
// ---------------------------------------------------------------------------

const TEMPO_VISTO_KEY = "axis-viaje-tempo-visto";

type TempoGate = {
  // true = cadastrado (livre sempre); false = visitante;
  // null = sessão ainda conferindo (não consumir a visita grátis nem
  // mostrar convite a quem talvez já seja cadastrado).
  cadastrado: boolean | null;
  onGoSignup: () => void;
};

const TempoGateContext = createContext<TempoGate>({ cadastrado: false, onGoSignup: () => {} });

export function TempoGateProvider({
  cadastrado,
  onGoSignup,
  children,
}: TempoGate & { children: ReactNode }) {
  return (
    <TempoGateContext.Provider value={{ cadastrado, onGoSignup }}>{children}</TempoGateContext.Provider>
  );
}

// Decisão desta abertura do app, tomada na primeira vez que alguma parte
// da área do tempo aparece para um visitante. Vive só na memória da
// página: recarregar/reabrir é uma nova visita e decide de novo pela
// marca do aparelho.
let decisaoDaVisita: "livre" | "convite" | null = null;
// O convite (suave na visita grátis, cheio nas seguintes) aparece uma
// única vez por abertura, mesmo com a observação sazonal repetida em
// vários cartões de resultado.
let conviteReivindicado = false;

export type TempoAcesso = "livre" | "convite" | "aguardando";

// true = visitante (convite faz sentido); false = cadastrado (nunca
// convidar quem já tem cadastro); null = sessão ainda conferindo.
export function useEhVisitanteTempo(): boolean | null {
  const { cadastrado } = useContext(TempoGateContext);
  return cadastrado === null ? null : !cadastrado;
}

// ativo=false: esta parte da área do tempo não está sendo mostrada agora
// (ex.: Radar aberto em outro tema, destino sem observação relevante) —
// não consome a visita grátis nem decide nada.
export function useTempoAcesso(ativo: boolean = true): TempoAcesso {
  const { cadastrado } = useContext(TempoGateContext);
  if (!ativo) return "livre";
  if (cadastrado === null) return "aguardando";
  if (cadastrado) return "livre";
  if (decisaoDaVisita === null) {
    let jaViu = false;
    try {
      jaViu = window.localStorage.getItem(TEMPO_VISTO_KEY) === "1";
      if (!jaViu) window.localStorage.setItem(TEMPO_VISTO_KEY, "1");
    } catch {
      // armazenamento indisponível: abre nesta visita, sem gravar marca
      jaViu = false;
    }
    decisaoDaVisita = jaViu ? "convite" : "livre";
  }
  return decisaoDaVisita;
}

// true só para o primeiro componente da área do tempo nesta abertura que
// tem algo a mostrar (ativo) — é ele quem mostra o convite; os demais
// (ex.: outros cartões com a observação sazonal) não repetem o mesmo
// convite na mesma tela. Quem não tem conteúdo (ex.: destino sem efeito
// sazonal relevante) não reivindica, para não roubar o convite de quem
// vai mostrar.
export function useReivindicaConvite(ativo: boolean): boolean {
  const [meu] = useState(() => {
    if (!ativo || conviteReivindicado) return false;
    conviteReivindicado = true;
    return true;
  });
  return meu;
}

function useGoSignup() {
  return useContext(TempoGateContext).onGoSignup;
}

// Convite cheio: ocupa o lugar do conteúdo da área do tempo a partir da
// segunda visita do visitante. Benefício em linguagem simples, cadastro
// gratuito nomeado, e a pesquisa aberta dita com todas as letras.
export function TempoConvite() {
  const onGoSignup = useGoSignup();
  return (
    <div className="mt-6 rounded-[10px] border border-[var(--accent)] bg-[var(--surface-2)] p-5">
      <h3 className="font-display text-lg font-semibold text-[var(--text)]">
        A área do tempo é livre para quem tem cadastro
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-[var(--text)]">
        Você já viu esta área uma vez como visitante. Com o cadastro gratuito, ela fica sempre aberta para você: o
        tempo de hoje e de amanhã, o clima de cada destino mês a mês, o kite e a maré dos parrachos. Criar o
        cadastro é gratuito e leva um minuto — e a pesquisa de viagens continua aberta para todo mundo, com ou sem
        cadastro.
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        <GoldButton onClick={onGoSignup}>Criar meu cadastro gratuito</GoldButton>
        <GhostButton onClick={onGoSignup}>Já tenho conta</GhostButton>
      </div>
    </div>
  );
}

// Convite suave, depois do conteúdo inteiro na visita grátis do visitante:
// a pessoa viu tudo; o convite só conta o que o cadastro mantém aberto.
export function TempoConviteSuave() {
  const onGoSignup = useGoSignup();
  return (
    <div className="mt-6 rounded-[10px] border border-[var(--border)] bg-[var(--surface)] p-5">
      <p className="text-sm leading-relaxed text-[var(--text)]">
        Esta é a área do tempo da Axis Viaje — e ela é livre para quem tem cadastro. Criar o seu é gratuito e mantém
        o clima e a maré sempre abertos para você. A pesquisa de viagens, essa continua aberta para todo mundo.
      </p>
      <div className="mt-3 flex flex-wrap gap-2">
        <GoldButton onClick={onGoSignup}>Criar meu cadastro gratuito</GoldButton>
      </div>
    </div>
  );
}

// Versão de uma linha, para a observação sazonal nos cartões de resultado
// (onde a caixa cheia não cabe). Só o primeiro cartão da tela a mostra.
export function TempoConviteLinha({ suave }: { suave?: boolean }) {
  const onGoSignup = useGoSignup();
  return (
    <p className="mt-1 text-xs text-[var(--dim)]">
      {suave
        ? "O clima de cada destino, mês a mês, é a área do tempo da Axis Viaje — livre para quem tem cadastro gratuito. "
        : "A observação do clima é parte da área do tempo da Axis Viaje, livre para quem tem cadastro gratuito. "}
      <button
        type="button"
        onClick={onGoSignup}
        className="font-semibold text-[var(--accent-2)] underline decoration-[var(--accent)] underline-offset-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
      >
        Criar meu cadastro gratuito
      </button>
    </p>
  );
}
