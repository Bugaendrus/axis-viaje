import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";
import { useQuery } from "@tanstack/react-query";
import { api, type ApiResponse } from "./api";

import heroImg from "./assets/hero.jpg";
import logoLockupImg from "./assets/logo-lockup.webp";
import logoSymbolImg from "./assets/logo-symbol.webp";
import logoSymbol512 from "./assets/logo-symbol-512.png";
import logoSymbol180 from "./assets/logo-symbol-180.png";
import recifeImg from "./assets/recife.jpg";
import jpaTambauImg from "./assets/jpa-tambau.jpg";
import jpaOrlaImg from "./assets/jpa-orla.jpg";
import natalImg from "./assets/natal.jpg";
import pipaImg from "./assets/pipa.jpg";
import gostosoImg from "./assets/gostoso.jpg";
import tourosImg from "./assets/touros.jpg";
import maracajauImg from "./assets/maracajau.jpg";
import noronhaImg from "./assets/noronha.jpg";
import gramadoImg from "./assets/gramado.jpg";
import buenosairesImg from "./assets/buenosaires.jpg";
import lencoisImg from "./assets/lencois.jpg";
import rioImg from "./assets/rio.jpg";
import chapadaImg from "./assets/chapada.jpg";
import manausImg from "./assets/manaus.jpg";
import flatBugaendrusPnSalaImg from "./assets/flat-bugaendrus-pn-sala.jpg";
import flatBugaendrusPnVistaImg from "./assets/flat-bugaendrus-pn-vista.jpg";
import flatBugaendrusPnQuarto1Img from "./assets/flat-bugaendrus-pn-quarto1.jpg";
import flatBugaendrusPnQuarto2Img from "./assets/flat-bugaendrus-pn-quarto2.jpg";

// Official Axis Viaje logomark (chosen by the owner): golden compass with a
// route arc, rising sun and waves on dark navy, AXIS VIAJE in golden serif.
// logo-axis-viaje.webp in assets/ is the original file; lockup/symbol are
// tight crops of that same artwork for the hero, footer and favicon.
export const LOGO_LOCKUP = logoLockupImg;
export const LOGO_SYMBOL = logoSymbolImg;

/** Point the page favicon / touch icon at the compass symbol. */
export function installBrandIcons() {
  const set = (rel: string, href: string, type?: string) => {
    let link = document.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
    if (!link) {
      link = document.createElement("link");
      link.rel = rel;
      document.head.appendChild(link);
    }
    if (type) link.type = type;
    link.href = href;
  };
  set("icon", logoSymbol512, "image/png");
  set("apple-touch-icon", logoSymbol180, "image/png");
}

// Cartão clicável (pedido de Adelci, 24/12/2026): tocar em qualquer
// parte do cartão abre a ficha/página; botões, links e campos internos
// continuam donos do próprio toque.
export function cardClickOpens(e: MouseEvent<HTMLElement>): boolean {
  return !(e.target as HTMLElement).closest("button, a, input, select, textarea, label");
}

/** Brand hero: the full lockup (symbol + name) at the top of the page. */
export function BrandHero() {
  return (
    <header className="flex flex-col items-center pb-2 pt-6 text-center">
      <img
        src={LOGO_LOCKUP}
        alt="Axis Viaje — bússola dourada com rota, sol nascente e ondas"
        className="w-60 max-w-full rounded-[var(--radius)] shadow-[0_18px_50px_rgba(0,0,0,0.45)] sm:w-72"
        style={{ border: "1px solid rgba(201,162,39,0.45)" }}
      />
    </header>
  );
}

// ---------------------------------------------------------------------------
// Número institucional da Axis Viaje (decisão do proprietário, 16/12/2026):
// WhatsApp Business (84) 99483-3737, canal MANUAL da equipe para dúvidas
// sobre destinos, hospedagens e roteiros. É o contato público da
// plataforma — distinto do WhatsApp de cada casa (reserva direta) e do
// WhatsApp da Bugaendrus. Nada de atendimento automático prometido: quem
// responde é a equipe. A mensagem pré-preenchida é a saudação dos
// contatos da Axis ("Vim pela Axis Viaje").
export const AXIS_WHATSAPP_DISPLAY = "(84) 99483-3737";
export const AXIS_WHATSAPP_URL = `https://wa.me/5584994833737?text=${encodeURIComponent("Olá! Vim pela Axis Viaje.")}`;
export const AXIS_CONTACT_EMAIL = "contato@axis-viaje.com.br";
export const AXIS_INSTAGRAM_URL = "https://www.instagram.com/axisviaje/";
// RELIGADO (decisão de Adelci, 29/12/2026): a API oficial está enviando e
// recebendo (webhook provado ida e volta em 29/12/2026, caixa de entrada na
// Área do Proprietário). O desvio temporário para e-mail/Instagram de
// 24/12/2026 acabou: o contato público volta ao wa.me do número
// institucional (84) 99483-3737.
export const AXIS_WHATSAPP_RECEIVING = true;
export const AXIS_CONTACT_URL = AXIS_WHATSAPP_RECEIVING
  ? AXIS_WHATSAPP_URL
  : `mailto:${AXIS_CONTACT_EMAIL}?subject=${encodeURIComponent("Olá! Vim pela Axis Viaje")}`;

/** Botão-link de contato com a equipe Axis Viaje (e-mail enquanto a API do WhatsApp não recebe). */
export function AxisWhatsAppLink({ label }: { label?: string }) {
  return (
    <a
      href={AXIS_CONTACT_URL}
      {...(AXIS_WHATSAPP_RECEIVING ? { target: "_blank", rel: "noreferrer" } : {})}
      className="btn-like inline-flex items-center justify-center gap-2 rounded-[10px] border border-[var(--border)] bg-transparent px-4 py-2.5 font-medium text-[var(--text)] transition-opacity"
    >
      {label ?? (AXIS_WHATSAPP_RECEIVING ? "Fale com a Axis Viaje no WhatsApp" : "Fale com a Axis Viaje por e-mail")}
    </a>
  );
}

/** Brand footer: compass symbol + name, closing the page. */
export function BrandFooter() {
  return (
    <footer className="mt-14 flex flex-col items-center gap-3 border-t border-[var(--border)] pt-8 text-center">
      <img
        src={LOGO_SYMBOL}
        alt=""
        className="h-16 w-16 rounded-xl"
        style={{ border: "1px solid rgba(201,162,39,0.45)" }}
      />
      <p className="font-display text-lg font-semibold tracking-[0.35em] text-[var(--accent-2)]">AXIS VIAJE</p>
      <p className="max-w-md text-xs text-[var(--dim)]">
        Curadoria de viagens com descanso de verdade: destinos avaliados pelo método AXIS, hospedagem com reserva
        direta, passeios, restaurantes e roteiro dia a dia.
      </p>
      <div className="mt-2 flex flex-wrap items-center justify-center gap-2">
        <a
          href={AXIS_CONTACT_URL}
          {...(AXIS_WHATSAPP_RECEIVING ? { target: "_blank", rel: "noreferrer" } : {})}
          className="btn-like inline-flex items-center justify-center gap-2 rounded-[10px] bg-[var(--accent)] px-5 py-2.5 font-semibold text-[var(--on-accent)] transition-opacity"
        >
          {AXIS_WHATSAPP_RECEIVING ? "Fale com a Axis Viaje no WhatsApp" : "Fale com a Axis Viaje por e-mail"}
        </a>
        {!AXIS_WHATSAPP_RECEIVING && (
          <a
            href={AXIS_INSTAGRAM_URL}
            target="_blank"
            rel="noreferrer"
            className="btn-like inline-flex items-center justify-center gap-2 rounded-[10px] border border-[var(--border)] bg-transparent px-5 py-2.5 font-medium text-[var(--text)] transition-opacity"
          >
            Instagram @axisviaje
          </a>
        )}
      </div>
      <p className="max-w-md text-xs text-[var(--dim)]">
        {AXIS_WHATSAPP_RECEIVING
          ? `Canal da equipe Axis Viaje — ${AXIS_WHATSAPP_DISPLAY}. Atendimento manual da nossa equipe para dúvidas sobre destinos, hospedagens e roteiros.`
          : `Canal da equipe Axis Viaje — ${AXIS_CONTACT_EMAIL} ou Instagram @axisviaje. Atendimento manual da nossa equipe para dúvidas sobre destinos, hospedagens e roteiros.`}
      </p>
      <a
        href="#/radar"
        className="mt-2 text-sm font-medium text-[var(--accent-2)] underline decoration-[var(--accent)] underline-offset-4"
      >
        Radar Axis Viaje — os destinos mais buscados do momento
      </a>
    </footer>
  );
}

import recMarcoZeroImg from "./assets/rec-marco-zero.jpg";
import recBoaViagemImg from "./assets/rec-boa-viagem.jpg";
import recRuaBomJesusImg from "./assets/rec-rua-bom-jesus.jpg";
import recPonteMauricioImg from "./assets/rec-ponte-mauricio.jpg";
import recColunaCristalImg from "./assets/rec-coluna-cristal.jpg";
import recCasteloBrennandImg from "./assets/rec-castelo-brennand.jpg";
import oliSeImg from "./assets/oli-se.jpg";
import oliConventoSaoFranciscoImg from "./assets/oli-convento-sao-francisco.jpg";
import oliSaoBentoImg from "./assets/oli-sao-bento.jpg";
import oliAniversarioImg from "./assets/oli-aniversario.jpg";
import pgaPiscinasImg from "./assets/pga-piscinas.jpg";
import pgaPiscinas2Img from "./assets/pga-piscinas-2.jpg";
import pgaJangadasImg from "./assets/pga-jangadas.jpg";
import pgaMuroAltoImg from "./assets/pga-muro-alto.jpg";
import pgaMaracaipeImg from "./assets/pga-maracaipe.jpg";
import pgaPontalMaracaipeImg from "./assets/pga-pontal-maracaipe.jpg";
import pgaCupeImg from "./assets/pga-cupe.jpg";
import tamCarneirosImg from "./assets/tam-carneiros.jpg";
import tamCarneiros2Img from "./assets/tam-carneiros-2.jpg";
import tamCapelaImg from "./assets/tam-capela.jpg";
import tamCapela2Img from "./assets/tam-capela-2.jpg";
import tamIgrejinhaImg from "./assets/tam-igrejinha.jpg";
import norBaiaDosPorcosImg from "./assets/nor-baia-dos-porcos.jpg";
import norSanchoImg from "./assets/nor-sancho.jpg";
import norDoisIrmaosImg from "./assets/nor-dois-irmaos.jpg";
import norMorroDoPicoImg from "./assets/nor-morro-do-pico.jpg";
import norAtalaiaImg from "./assets/nor-atalaia.jpg";
import norConceicaoImg from "./assets/nor-conceicao.jpg";

import alMcoCoraisImg from "./assets/al-mco-corais.jpg";
import alMcoJangadasImg from "./assets/al-mco-jangadas.jpg";
import alMcoJatiucaImg from "./assets/al-mco-jatiuca.jpg";
import alMcoCatedralImg from "./assets/al-mco-catedral.jpg";
import alMcoMiranteImg from "./assets/al-mco-mirante.jpg";
import alMcoPontalImg from "./assets/al-mco-pontal.jpg";
import alMrgAntunesImg from "./assets/al-mrg-antunes.jpg";
import alMrgAntunes2Img from "./assets/al-mrg-antunes-2.jpg";
import alMrgBurgalhauImg from "./assets/al-mrg-burgalhau.jpg";
import alMrgMarImg from "./assets/al-mrg-mar.jpg";
import alJapBoqueiraoImg from "./assets/al-jap-boqueirao.jpg";
import alJapTaborImg from "./assets/al-jap-tabor.jpg";
import alJapPontalImg from "./assets/al-jap-pontal.jpg";
import alMilPortoDaRuaImg from "./assets/al-mil-porto-da-rua.jpg";
import alMilMarceneiroImg from "./assets/al-mil-marceneiro.jpg";
import alMilToqueImg from "./assets/al-mil-toque.jpg";
import alMilPeixeBoiImg from "./assets/al-mil-peixe-boi.jpg";
import alBsmOrlaImg from "./assets/al-bsm-orla.jpg";
import alBsmFrancesImg from "./assets/al-bsm-frances.jpg";
import alBsmFrances2Img from "./assets/al-bsm-frances-2.jpg";
import alPirRioImg from "./assets/al-pir-rio.jpg";
import alPirXingoImg from "./assets/al-pir-xingo.jpg";
import baSsaPelourinhoImg from "./assets/ba-ssa-pelourinho.jpg";
import baSsaElevadorImg from "./assets/ba-ssa-elevador.jpg";
import baSsaFarolBarraImg from "./assets/ba-ssa-farol-barra.jpg";
import baSsaBonfimImg from "./assets/ba-ssa-bonfim.jpg";
import baSsaMercadoModeloImg from "./assets/ba-ssa-mercado-modelo.jpg";
import baSsaIlhaFradesImg from "./assets/ba-ssa-ilha-frades.jpg";
import baMorFortalezaImg from "./assets/ba-mor-fortaleza.jpg";
import baMorSegundaPraiaImg from "./assets/ba-mor-segunda-praia.jpg";
import baBpsCidadeHistoricaImg from "./assets/ba-bps-cidade-historica.jpg";
import baBpsPassarelaImg from "./assets/ba-bps-passarela.jpg";
import baArrVilaImg from "./assets/ba-arr-vila.jpg";
import baArrCoraisImg from "./assets/ba-arr-corais.jpg";
import baTraQuadradoImg from "./assets/ba-tra-quadrado.jpg";
import baTraEspelhoImg from "./assets/ba-tra-espelho.jpg";
import baCarRuaImg from "./assets/ba-car-rua.jpg";
import baCarRioImg from "./assets/ba-car-rio.jpg";
import baIosCatedralImg from "./assets/ba-ios-catedral.jpg";
import baIosMilionariosImg from "./assets/ba-ios-milionarios.jpg";
import baItcConchaImg from "./assets/ba-itc-concha.jpg";
import baItcPrainhaImg from "./assets/ba-itc-prainha.jpg";
import baItcRaftingImg from "./assets/ba-itc-rafting.jpg";
import baMruTaipuImg from "./assets/ba-mru-taipu.jpg";
import baMruPontaMutaImg from "./assets/ba-mru-ponta-muta.jpg";
import baMruBaiaImg from "./assets/ba-mru-baia.jpg";
import ceForPonteInglesesImg from "./assets/ce-for-ponte-ingleses.jpg";
import ceForPraiaFuturoImg from "./assets/ce-for-praia-futuro.jpg";
import ceForBeiraMarImg from "./assets/ce-for-beira-mar.jpg";
import ceForDragaoImg from "./assets/ce-for-dragao.jpg";
import ceForCatedralImg from "./assets/ce-for-catedral.jpg";
import ceForMercadoImg from "./assets/ce-for-mercado.jpg";
import ceForTheatroImg from "./assets/ce-for-theatro.jpg";
import ceAqzInsanoImg from "./assets/ce-aqz-insano.jpg";
import ceAqzPortoDunasImg from "./assets/ce-aqz-porto-dunas.jpg";
import ceJerDunaImg from "./assets/ce-jer-duna.jpg";
import ceJerPedraFuradaImg from "./assets/ce-jer-pedra-furada.jpg";
import ceJerLagoaParaisoImg from "./assets/ce-jer-lagoa-paraiso.jpg";
import ceJerIgrejaImg from "./assets/ce-jer-igreja.jpg";
import ceJerArvoreImg from "./assets/ce-jer-arvore.jpg";
import ceCamBarreirasImg from "./assets/ce-cam-barreiras.jpg";
import ceCamTatajubaImg from "./assets/ce-cam-tatajuba.jpg";
import ceCamIlhaAmorImg from "./assets/ce-cam-ilha-amor.jpg";
import ceCnqVilaImg from "./assets/ce-cnq-vila.jpg";
import ceCnqFalesiasImg from "./assets/ce-cnq-falesias.jpg";
import ceBebFontesImg from "./assets/ce-beb-fontes.jpg";
import ceBebFalesiasImg from "./assets/ce-beb-falesias.jpg";
import seAjuOrlaImg from "./assets/se-aju-orla.jpg";
import seAjuCaranguejoImg from "./assets/se-aju-caranguejo.jpg";
import seAjuMuseuImg from "./assets/se-aju-museu.jpg";
import seAjuMuseu2024Img from "./assets/se-aju-museu-2024.jpg";
import seSacPraiaImg from "./assets/se-sac-praia.jpg";
import seSacDunasImg from "./assets/se-sac-dunas.jpg";
import seScrPracaImg from "./assets/se-scr-praca.jpg";
import seScrLaranjeirasImg from "./assets/se-scr-laranjeiras.jpg";
import seScrLaranjeiras2Img from "./assets/se-scr-laranjeiras-2.jpg";
import seCanCanionsImg from "./assets/se-can-canions.jpg";
import seCanParedoesImg from "./assets/se-can-paredoes.jpg";
import seCanRioImg from "./assets/se-can-rio.jpg";
import seCanNavegacaoImg from "./assets/se-can-navegacao.jpg";
import seCanMaxImg from "./assets/se-can-max.jpg";
import seCanUsinaImg from "./assets/se-can-usina.jpg";
import piPhbDeltaImg from "./assets/pi-phb-delta.jpg";
import piPhbGuarasImg from "./assets/pi-phb-guaras.jpg";
import piPhbPortoBarcasImg from "./assets/pi-phb-porto-barcas.jpg";
import piPhbPortinhoImg from "./assets/pi-phb-portinho.jpg";
import piBgrPraiaImg from "./assets/pi-bgr-praia.jpg";
import piBgrPorDoSolImg from "./assets/pi-bgr-por-do-sol.jpg";
import piLcoCoqueiroImg from "./assets/pi-lco-coqueiro.jpg";
import piLcoMacapaImg from "./assets/pi-lco-macapa.jpg";
import piTheEncontroImg from "./assets/pi-the-encontro.jpg";
import piThePonteImg from "./assets/pi-the-ponte.jpg";
import piTheKarnakImg from "./assets/pi-the-karnak.jpg";
import piTheMuseuImg from "./assets/pi-the-museu.jpg";
import piTheSaoBeneditoImg from "./assets/pi-the-sao-benedito.jpg";
import piTheTheatroImg from "./assets/pi-the-theatro.jpg";
import maSlzCentroImg from "./assets/ma-slz-centro.jpg";
import maSlzRuaPortugalImg from "./assets/ma-slz-rua-portugal.jpg";
import maSlzPalacioImg from "./assets/ma-slz-palacio.jpg";
import maSlzTeatroImg from "./assets/ma-slz-teatro.jpg";
import maSlzLagoaJansenImg from "./assets/ma-slz-lagoa-jansen.jpg";
import maSlzCalhauImg from "./assets/ma-slz-calhau.jpg";
import maAlcCentroImg from "./assets/ma-alc-centro.jpg";
import maBarLagoaAzulImg from "./assets/ma-bar-lagoa-azul.jpg";
import maBarLagoaBonitaImg from "./assets/ma-bar-lagoa-bonita.jpg";
import maBarPreguicasImg from "./assets/ma-bar-preguicas.jpg";
import maBarDunasImg from "./assets/ma-bar-dunas.jpg";
import maBarCabureImg from "./assets/ma-bar-cabure.jpg";
import maBarPierImg from "./assets/ma-bar-pier.jpg";
import maBarPorDoSolImg from "./assets/ma-bar-por-do-sol.jpg";
import maSamBetaniaImg from "./assets/ma-sam-betania.jpg";
import maAtiVilaImg from "./assets/ma-ati-vila.jpg";
import maCarPortalImg from "./assets/ma-car-portal.jpg";
import maCarSaoRomaoImg from "./assets/ma-car-sao-romao.jpg";
import maCarPedraCaidaImg from "./assets/ma-car-pedra-caida.jpg";
import maCarCachoeiraImg from "./assets/ma-car-cachoeira.jpg";
import maCarEncantoAzulImg from "./assets/ma-car-encanto-azul.jpg";
import maCarPocoAzulImg from "./assets/ma-car-poco-azul.jpg";
import maCarRiachaoImg from "./assets/ma-car-riachao.jpg";
import spSaoMaspImg from "./assets/sp-sao-masp.jpg";
import spCjoVistaImg from "./assets/sp-cjo-vista.jpg";
import spMveVilaImg from "./assets/sp-mve-vila.jpg";
import spApaBasilicaImg from "./assets/sp-apa-basilica.jpg";
import spApaBasilica2Img from "./assets/sp-apa-basilica2.jpg";
import spSrqBrasitalImg from "./assets/sp-srq-brasital.jpg";
import spSrqSitioImg from "./assets/sp-srq-sitio.jpg";
import spCpsTaquaralImg from "./assets/sp-cps-taquaral.jpg";
import spCpsCatedralImg from "./assets/sp-cps-catedral.jpg";
import spRibTeatroImg from "./assets/sp-rib-teatro.jpg";
import spRibCurupiraImg from "./assets/sp-rib-curupira.jpg";
import rjRioCristoImg from "./assets/rj-rio-cristo.jpg";
import rjArcGrutaAzulImg from "./assets/rj-arc-gruta-azul.jpg";
import rjSaqNazarethImg from "./assets/rj-saq-nazareth.jpg";
import rjAngLopesMendesImg from "./assets/rj-ang-lopes-mendes.jpg";
import rjAngLopesMendes2Img from "./assets/rj-ang-lopes-mendes2.jpg";
import mgOupInconfidenciaImg from "./assets/mg-oup-inconfidencia.jpg";
import mgOupTiradentesImg from "./assets/mg-oup-tiradentes.jpg";
import mgOupTiradentesMturImg from "./assets/mg-oup-tiradentes-mtur.jpg";
import mgMnaPracaMinasImg from "./assets/mg-mna-praca-minas.jpg";
import mgTirMatrizImg from "./assets/mg-tir-matriz.jpg";
import mgTirMatriz2Img from "./assets/mg-tir-matriz2.jpg";
import mgSjdMariaFumacaImg from "./assets/mg-sjd-maria-fumaca.jpg";
import mgSjdSaoFranciscoImg from "./assets/mg-sjd-sao-francisco.jpg";
import mgPocThermasImg from "./assets/mg-poc-thermas.jpg";
import mgArxGrandeHotelImg from "./assets/mg-arx-grande-hotel.jpg";
import mgSloParqueImg from "./assets/mg-slo-parque.jpg";
import mgCxbParqueImg from "./assets/mg-cxb-parque.jpg";
import esVveConventoImg from "./assets/es-vve-convento.jpg";
import esGpiPraiaMorroImg from "./assets/es-gpi-praia-morro.jpg";
import esGpiConceicaoImg from "./assets/es-gpi-conceicao.jpg";
import esDmaPedraAzulImg from "./assets/es-dma-pedra-azul.jpg";

import forteReisMagosImg from "./assets/tours/forte-reis-magos.jpg";
import forteReisMagos2Img from "./assets/tours/forte-reis-magos-2.jpg";
import dunasGenipabuImg from "./assets/tours/dunas-genipabu.jpg";
import baiaGolfinhosImg from "./assets/tours/baia-dos-golfinhos.jpg";
import porDoSolJacareImg from "./assets/tours/por-do-sol-jacare.jpg";
import saoMiguelGostosoImg from "./assets/tours/sao-miguel-do-gostoso.jpg";
import parrachosMaracajauImg from "./assets/tours/parrachos-maracajau.jpg";

export const IMAGES: Record<string, string> = {
  "hero.jpg": heroImg,
  "flat-bugaendrus-pn-sala.jpg": flatBugaendrusPnSalaImg,
  "flat-bugaendrus-pn-vista.jpg": flatBugaendrusPnVistaImg,
  "flat-bugaendrus-pn-quarto1.jpg": flatBugaendrusPnQuarto1Img,
  "flat-bugaendrus-pn-quarto2.jpg": flatBugaendrusPnQuarto2Img,
  "jpa-tambau.jpg": jpaTambauImg,
  "jpa-orla.jpg": jpaOrlaImg,
  "recife.jpg": recifeImg,
  "natal.jpg": natalImg,
  "pipa.jpg": pipaImg,
  "gostoso.jpg": gostosoImg,
  "touros.jpg": tourosImg,
  "maracajau.jpg": maracajauImg,
  "noronha.jpg": noronhaImg,
  "gramado.jpg": gramadoImg,
  "buenosaires.jpg": buenosairesImg,
  "lencois.jpg": lencoisImg,
  "rio.jpg": rioImg,
  "chapada.jpg": chapadaImg,
  "manaus.jpg": manausImg,
  "rec-marco-zero.jpg": recMarcoZeroImg,
  "rec-boa-viagem.jpg": recBoaViagemImg,
  "rec-rua-bom-jesus.jpg": recRuaBomJesusImg,
  "rec-ponte-mauricio.jpg": recPonteMauricioImg,
  "rec-coluna-cristal.jpg": recColunaCristalImg,
  "rec-castelo-brennand.jpg": recCasteloBrennandImg,
  "oli-se.jpg": oliSeImg,
  "oli-convento-sao-francisco.jpg": oliConventoSaoFranciscoImg,
  "oli-sao-bento.jpg": oliSaoBentoImg,
  "oli-aniversario.jpg": oliAniversarioImg,
  "pga-piscinas.jpg": pgaPiscinasImg,
  "pga-piscinas-2.jpg": pgaPiscinas2Img,
  "pga-jangadas.jpg": pgaJangadasImg,
  "pga-muro-alto.jpg": pgaMuroAltoImg,
  "pga-maracaipe.jpg": pgaMaracaipeImg,
  "pga-pontal-maracaipe.jpg": pgaPontalMaracaipeImg,
  "pga-cupe.jpg": pgaCupeImg,
  "tam-carneiros.jpg": tamCarneirosImg,
  "tam-carneiros-2.jpg": tamCarneiros2Img,
  "tam-capela.jpg": tamCapelaImg,
  "tam-capela-2.jpg": tamCapela2Img,
  "tam-igrejinha.jpg": tamIgrejinhaImg,
  "nor-baia-dos-porcos.jpg": norBaiaDosPorcosImg,
  "nor-sancho.jpg": norSanchoImg,
  "nor-dois-irmaos.jpg": norDoisIrmaosImg,
  "nor-morro-do-pico.jpg": norMorroDoPicoImg,
  "nor-atalaia.jpg": norAtalaiaImg,
  "nor-conceicao.jpg": norConceicaoImg,
  "al-mco-corais.jpg": alMcoCoraisImg,
  "al-mco-jangadas.jpg": alMcoJangadasImg,
  "al-mco-jatiuca.jpg": alMcoJatiucaImg,
  "al-mco-catedral.jpg": alMcoCatedralImg,
  "al-mco-mirante.jpg": alMcoMiranteImg,
  "al-mco-pontal.jpg": alMcoPontalImg,
  "al-mrg-antunes.jpg": alMrgAntunesImg,
  "al-mrg-antunes-2.jpg": alMrgAntunes2Img,
  "al-mrg-burgalhau.jpg": alMrgBurgalhauImg,
  "al-mrg-mar.jpg": alMrgMarImg,
  "al-jap-boqueirao.jpg": alJapBoqueiraoImg,
  "al-jap-tabor.jpg": alJapTaborImg,
  "al-jap-pontal.jpg": alJapPontalImg,
  "al-mil-porto-da-rua.jpg": alMilPortoDaRuaImg,
  "al-mil-marceneiro.jpg": alMilMarceneiroImg,
  "al-mil-toque.jpg": alMilToqueImg,
  "al-mil-peixe-boi.jpg": alMilPeixeBoiImg,
  "al-bsm-orla.jpg": alBsmOrlaImg,
  "al-bsm-frances.jpg": alBsmFrancesImg,
  "al-bsm-frances-2.jpg": alBsmFrances2Img,
  "al-pir-rio.jpg": alPirRioImg,
  "al-pir-xingo.jpg": alPirXingoImg,
  "ba-ssa-pelourinho.jpg": baSsaPelourinhoImg,
  "ba-ssa-elevador.jpg": baSsaElevadorImg,
  "ba-ssa-farol-barra.jpg": baSsaFarolBarraImg,
  "ba-ssa-bonfim.jpg": baSsaBonfimImg,
  "ba-ssa-mercado-modelo.jpg": baSsaMercadoModeloImg,
  "ba-ssa-ilha-frades.jpg": baSsaIlhaFradesImg,
  "ba-mor-fortaleza.jpg": baMorFortalezaImg,
  "ba-mor-segunda-praia.jpg": baMorSegundaPraiaImg,
  "ba-bps-cidade-historica.jpg": baBpsCidadeHistoricaImg,
  "ba-bps-passarela.jpg": baBpsPassarelaImg,
  "ba-arr-vila.jpg": baArrVilaImg,
  "ba-arr-corais.jpg": baArrCoraisImg,
  "ba-tra-quadrado.jpg": baTraQuadradoImg,
  "ba-tra-espelho.jpg": baTraEspelhoImg,
  "ba-car-rua.jpg": baCarRuaImg,
  "ba-car-rio.jpg": baCarRioImg,
  "ba-ios-catedral.jpg": baIosCatedralImg,
  "ba-ios-milionarios.jpg": baIosMilionariosImg,
  "ba-itc-concha.jpg": baItcConchaImg,
  "ba-itc-prainha.jpg": baItcPrainhaImg,
  "ba-itc-rafting.jpg": baItcRaftingImg,
  "ba-mru-taipu.jpg": baMruTaipuImg,
  "ba-mru-ponta-muta.jpg": baMruPontaMutaImg,
  "ba-mru-baia.jpg": baMruBaiaImg,
  "ce-for-ponte-ingleses.jpg": ceForPonteInglesesImg,
  "ce-for-praia-futuro.jpg": ceForPraiaFuturoImg,
  "ce-for-beira-mar.jpg": ceForBeiraMarImg,
  "ce-for-dragao.jpg": ceForDragaoImg,
  "ce-for-catedral.jpg": ceForCatedralImg,
  "ce-for-mercado.jpg": ceForMercadoImg,
  "ce-for-theatro.jpg": ceForTheatroImg,
  "ce-aqz-insano.jpg": ceAqzInsanoImg,
  "ce-aqz-porto-dunas.jpg": ceAqzPortoDunasImg,
  "ce-jer-duna.jpg": ceJerDunaImg,
  "ce-jer-pedra-furada.jpg": ceJerPedraFuradaImg,
  "ce-jer-lagoa-paraiso.jpg": ceJerLagoaParaisoImg,
  "ce-jer-igreja.jpg": ceJerIgrejaImg,
  "ce-jer-arvore.jpg": ceJerArvoreImg,
  "ce-cam-barreiras.jpg": ceCamBarreirasImg,
  "ce-cam-tatajuba.jpg": ceCamTatajubaImg,
  "ce-cam-ilha-amor.jpg": ceCamIlhaAmorImg,
  "ce-cnq-vila.jpg": ceCnqVilaImg,
  "ce-cnq-falesias.jpg": ceCnqFalesiasImg,
  "ce-beb-fontes.jpg": ceBebFontesImg,
  "ce-beb-falesias.jpg": ceBebFalesiasImg,
  "se-aju-orla.jpg": seAjuOrlaImg,
  "se-aju-caranguejo.jpg": seAjuCaranguejoImg,
  "se-aju-museu.jpg": seAjuMuseuImg,
  "se-aju-museu-2024.jpg": seAjuMuseu2024Img,
  "se-sac-praia.jpg": seSacPraiaImg,
  "se-sac-dunas.jpg": seSacDunasImg,
  "se-scr-praca.jpg": seScrPracaImg,
  "se-scr-laranjeiras.jpg": seScrLaranjeirasImg,
  "se-scr-laranjeiras-2.jpg": seScrLaranjeiras2Img,
  "se-can-canions.jpg": seCanCanionsImg,
  "se-can-paredoes.jpg": seCanParedoesImg,
  "se-can-rio.jpg": seCanRioImg,
  "se-can-navegacao.jpg": seCanNavegacaoImg,
  "se-can-max.jpg": seCanMaxImg,
  "se-can-usina.jpg": seCanUsinaImg,
  "pi-phb-delta.jpg": piPhbDeltaImg,
  "pi-phb-guaras.jpg": piPhbGuarasImg,
  "pi-phb-porto-barcas.jpg": piPhbPortoBarcasImg,
  "pi-phb-portinho.jpg": piPhbPortinhoImg,
  "pi-bgr-praia.jpg": piBgrPraiaImg,
  "pi-bgr-por-do-sol.jpg": piBgrPorDoSolImg,
  "pi-lco-coqueiro.jpg": piLcoCoqueiroImg,
  "pi-lco-macapa.jpg": piLcoMacapaImg,
  "pi-the-encontro.jpg": piTheEncontroImg,
  "pi-the-ponte.jpg": piThePonteImg,
  "pi-the-karnak.jpg": piTheKarnakImg,
  "pi-the-museu.jpg": piTheMuseuImg,
  "pi-the-sao-benedito.jpg": piTheSaoBeneditoImg,
  "pi-the-theatro.jpg": piTheTheatroImg,
  "ma-slz-centro.jpg": maSlzCentroImg,
  "ma-slz-rua-portugal.jpg": maSlzRuaPortugalImg,
  "ma-slz-palacio.jpg": maSlzPalacioImg,
  "ma-slz-teatro.jpg": maSlzTeatroImg,
  "ma-slz-lagoa-jansen.jpg": maSlzLagoaJansenImg,
  "ma-slz-calhau.jpg": maSlzCalhauImg,
  "ma-alc-centro.jpg": maAlcCentroImg,
  "ma-bar-lagoa-azul.jpg": maBarLagoaAzulImg,
  "ma-bar-lagoa-bonita.jpg": maBarLagoaBonitaImg,
  "ma-bar-preguicas.jpg": maBarPreguicasImg,
  "ma-bar-dunas.jpg": maBarDunasImg,
  "ma-bar-cabure.jpg": maBarCabureImg,
  "ma-bar-pier.jpg": maBarPierImg,
  "ma-bar-por-do-sol.jpg": maBarPorDoSolImg,
  "ma-sam-betania.jpg": maSamBetaniaImg,
  "ma-ati-vila.jpg": maAtiVilaImg,
  "ma-car-portal.jpg": maCarPortalImg,
  "ma-car-sao-romao.jpg": maCarSaoRomaoImg,
  "ma-car-pedra-caida.jpg": maCarPedraCaidaImg,
  "ma-car-cachoeira.jpg": maCarCachoeiraImg,
  "ma-car-encanto-azul.jpg": maCarEncantoAzulImg,
  "ma-car-poco-azul.jpg": maCarPocoAzulImg,
  "ma-car-riachao.jpg": maCarRiachaoImg,
  "sp-sao-masp.jpg": spSaoMaspImg,
  "sp-cjo-vista.jpg": spCjoVistaImg,
  "sp-mve-vila.jpg": spMveVilaImg,
  "sp-apa-basilica.jpg": spApaBasilicaImg,
  "sp-apa-basilica2.jpg": spApaBasilica2Img,
  "sp-srq-brasital.jpg": spSrqBrasitalImg,
  "sp-srq-sitio.jpg": spSrqSitioImg,
  "sp-cps-taquaral.jpg": spCpsTaquaralImg,
  "sp-cps-catedral.jpg": spCpsCatedralImg,
  "sp-rib-teatro.jpg": spRibTeatroImg,
  "sp-rib-curupira.jpg": spRibCurupiraImg,
  "rj-rio-cristo.jpg": rjRioCristoImg,
  "rj-arc-gruta-azul.jpg": rjArcGrutaAzulImg,
  "rj-saq-nazareth.jpg": rjSaqNazarethImg,
  "rj-ang-lopes-mendes.jpg": rjAngLopesMendesImg,
  "rj-ang-lopes-mendes2.jpg": rjAngLopesMendes2Img,
  "mg-oup-inconfidencia.jpg": mgOupInconfidenciaImg,
  "mg-oup-tiradentes.jpg": mgOupTiradentesImg,
  "mg-oup-tiradentes-mtur.jpg": mgOupTiradentesMturImg,
  "mg-mna-praca-minas.jpg": mgMnaPracaMinasImg,
  "mg-tir-matriz.jpg": mgTirMatrizImg,
  "mg-tir-matriz2.jpg": mgTirMatriz2Img,
  "mg-sjd-maria-fumaca.jpg": mgSjdMariaFumacaImg,
  "mg-sjd-sao-francisco.jpg": mgSjdSaoFranciscoImg,
  "mg-poc-thermas.jpg": mgPocThermasImg,
  "mg-arx-grande-hotel.jpg": mgArxGrandeHotelImg,
  "mg-slo-parque.jpg": mgSloParqueImg,
  "mg-cxb-parque.jpg": mgCxbParqueImg,
  "es-vve-convento.jpg": esVveConventoImg,
  "es-gpi-praia-morro.jpg": esGpiPraiaMorroImg,
  "es-gpi-conceicao.jpg": esGpiConceicaoImg,
  "es-dma-pedra-azul.jpg": esDmaPedraAzulImg,
  "forte-reis-magos.jpg": forteReisMagosImg,
  "forte-reis-magos-2.jpg": forteReisMagos2Img,
  "dunas-genipabu.jpg": dunasGenipabuImg,
  "baia-dos-golfinhos.jpg": baiaGolfinhosImg,
  "por-do-sol-jacare.jpg": porDoSolJacareImg,
  "sao-miguel-do-gostoso.jpg": saoMiguelGostosoImg,
  "parrachos-maracajau.jpg": parrachosMaracajauImg,
};

export interface MediaItem {
  kind: "foto" | "video";
  asset: string | null;
  url: string | null;
  credito: string;
  fonte: string;
  fonteUrl: string | null;
  alt: string | null;
}

export function mediaSrc(m: MediaItem): string | null {
  if (m.asset && IMAGES[m.asset]) return IMAGES[m.asset] ?? null;
  return m.url;
}

/** Destinos do piloto de fotos do Google Places (decisão do proprietário,
 * 13/12/2026): Touros e Natal. Fora deles, os cartões não mudam — o
 * servidor também recusa fora do piloto, então isto é só a primeira
 * trava, no cliente. */
export const PHOTO_PILOT_DEST_IDS: ReadonlySet<string> = new Set(["tou", "nat"]);

/**
 * A foto do Google Places de uma casa (hospedagem ou restaurante) dos
 * destinos do piloto, no topo do cartão, com o crédito do autor sob a
 * imagem — "Foto: {autor} · via Google". Pelos termos do Google, a foto
 * é EXIBIDA via API com atribuição, nunca baixada para o nosso acervo:
 * quem busca é o servidor, com a chave dele, e devolve a imagem pronta.
 *
 * Carregamento preguiçoso: a chamada só acontece quando o cartão se
 * aproxima da tela (IntersectionObserver) e o resultado fica em cache
 * (cliente e servidor) — a lista nunca espera pelas fotos. Sem foto,
 * fora do piloto ou com qualquer falha, não renderiza NADA: o cartão
 * fica exatamente como é hoje, sem placeholder nem imagem quebrada.
 * A mídia verificada da própria casa, quando existe, tem prioridade —
 * os cartões só chamam este componente quando não há foto própria.
 */
export function PlacePhotoCover({
  kind,
  id,
  destId,
  name,
}: {
  kind: "hotel" | "estab";
  id: number;
  destId: string;
  name: string;
}) {
  const inPilot = PHOTO_PILOT_DEST_IDS.has(destId);
  const ref = useRef<HTMLDivElement | null>(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    if (!inPilot || near) return;
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setNear(true);
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) setNear(true);
      },
      { rootMargin: "300px" },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [inPilot, near]);

  const query = useQuery({
    queryKey: ["placePhoto", kind, id],
    queryFn: () => api.placePhoto({ kind, id }),
    enabled: inPilot && near,
    staleTime: 6 * 60 * 60 * 1000,
    gcTime: 6 * 60 * 60 * 1000,
    retry: false,
  });

  if (!inPilot) return null;
  const photo = query.data?.photo ?? null;
  if (!photo) return <div ref={ref} aria-hidden="true" />;
  return (
    <figure className="mb-3">
      <img
        src={photo}
        alt={`Foto de ${name} (via Google)`}
        className="h-40 w-full rounded-[10px] object-cover"
        loading="lazy"
      />
      <figcaption className="mt-1 text-[11px] leading-tight text-[var(--dim)]">
        Foto: {query.data?.author ?? "autor"} · via Google
      </figcaption>
    </figure>
  );
}

/**
 * Legenda de foto a partir do `alt` da mídia (auditoria de UX,
 * 18/12/2026): quando o `alt` é o NOME CRU DO ARQUIVO da foto — sequência
 * longa hexadecimal, sufixo "~mv2", extensão de imagem ou nome de arquivo
 * sem espaços — ele NÃO é legenda: é um nome interno que vazava para a
 * ficha (ex.: "6fca3fb5…~mv2 — Cobo"). Nesses casos a foto fica sem
 * legenda (tratada como sem `alt`); o crédito e a fonte continuam
 * aparecendo. Regra só de exibição — os dados não mudam.
 */
export function captionFromAlt(alt: string | null | undefined): string | null {
  if (!alt) return null;
  const t = alt.trim();
  if (!t) return null;
  if (/[0-9a-f]{16,}/i.test(t)) return null;
  if (/~mv2/i.test(t)) return null;
  if (/\.(jpe?g|png|webp|gif|avif|bmp|svg)\b/i.test(t)) return null;
  if (/^[^\s]+\.[a-z0-9]{2,5}$/i.test(t)) return null;
  return t;
}

/**
 * Gallery of verified real photos/short videos of the place, each with its
 * credit and source visible. Renders nothing when there is no verified
 * media — the caller shows the honest "still collecting" note instead of a
 * generic image.
 */
export function MediaGallery({ media, title }: { media: MediaItem[]; title: string }) {
  const fotos = media.filter((m) => m.kind === "foto" && mediaSrc(m));
  const videos = media.filter((m) => m.kind === "video" && mediaSrc(m));
  // Defesa das URLs que expiram (onda 3, 16/12/2026): as fotos vindas do
  // CDN do Instagram têm URL assinada com prazo — quando uma foto falha
  // ao carregar, ela é PULADA da galeria (some da faixa, das miniaturas
  // e do lightbox) em vez de aparecer como imagem quebrada na ficha.
  const [brokenSrcs, setBrokenSrcs] = useState<ReadonlySet<string>>(new Set());
  const fotosOk = fotos.filter((f) => {
    const s = mediaSrc(f);
    return s !== null && !brokenSrcs.has(s);
  });
  const markBroken = (f: MediaItem) => {
    const s = mediaSrc(f);
    if (!s) return;
    setBrokenSrcs((prev) => {
      if (prev.has(s)) return prev;
      const next = new Set(prev);
      next.add(s);
      return next;
    });
  };
  const [idx, setIdx] = useState(0);
  // Lightbox (16/12/2026): tocar na foto abre a foto grande, com
  // anterior/próxima, contador e o crédito/fonte da foto — o visitante
  // "viaja pelas fotos" sem sair da ficha. Esc/setas do teclado também
  // navegam; tocar fora da foto fecha.
  const [box, setBox] = useState<number | null>(null);
  useEffect(() => {
    if (box === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setBox(null);
      else if (e.key === "ArrowRight" && fotosOk.length > 1) setBox((b) => (b === null ? b : (b + 1) % fotosOk.length));
      else if (e.key === "ArrowLeft" && fotosOk.length > 1)
        setBox((b) => (b === null ? b : (b - 1 + fotosOk.length) % fotosOk.length));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [box === null, fotosOk.length]); // eslint-disable-line react-hooks/exhaustive-deps
  if (fotosOk.length === 0 && videos.length === 0) return null;
  const current = fotosOk[Math.min(idx, fotosOk.length - 1)];
  const boxFoto = box !== null ? fotosOk[Math.min(box, fotosOk.length - 1)] : undefined;
  return (
    <div className="mt-3">
      {current && (
        <figure className="relative">
          <button
            type="button"
            onClick={() => setBox(Math.min(idx, fotosOk.length - 1))}
            aria-label={`Ampliar as fotos de ${title}`}
            className="block w-full cursor-zoom-in"
          >
            <img
              src={mediaSrc(current) ?? ""}
              alt={captionFromAlt(current.alt) ?? `Foto real de ${title}`}
              className="h-56 w-full rounded-[10px] object-cover sm:h-72"
              loading="lazy"
              onError={() => markBroken(current)}
            />
          </button>
          <span className="pointer-events-none absolute right-2 top-2 rounded-full bg-black/60 px-2.5 py-1 text-[11px] font-semibold text-white">
            Ampliar
          </span>
          <figcaption className="mt-1.5 text-xs text-[var(--dim)]">
            {captionFromAlt(current.alt) ? `${captionFromAlt(current.alt)}. ` : ""}Foto: {current.credito} · Fonte:{" "}
            {current.fonteUrl ? (
              <a className="underline decoration-[var(--accent)] underline-offset-2" href={current.fonteUrl} target="_blank" rel="noopener">
                {current.fonte}
              </a>
            ) : (
              current.fonte
            )}
          </figcaption>
        </figure>
      )}
      {fotosOk.length > 1 && (
        <div className="mt-2 flex gap-2">
          {fotosOk.map((f, i) => (
            <button
              key={`${f.asset ?? f.url}-${i}`}
              type="button"
              onClick={() => setIdx(i)}
              aria-label={`Ver foto ${i + 1} de ${title}`}
              aria-pressed={i === idx}
              className={`overflow-hidden rounded-[8px] border-2 ${i === idx ? "border-[var(--accent)]" : "border-transparent opacity-70"}`}
            >
              <img src={mediaSrc(f) ?? ""} alt="" className="h-14 w-20 object-cover" loading="lazy" onError={() => markBroken(f)} />
            </button>
          ))}
        </div>
      )}
      {videos.map((v, i) => {
        const src = mediaSrc(v) ?? "";
        const isFile = /\.(mp4|webm)(\?|$)/i.test(src);
        return (
          <figure key={`${src}-${i}`} className="mt-3">
            {isFile ? (
              <video src={src} controls playsInline preload="metadata" className="w-full rounded-[10px]" aria-label={`Vídeo curto de ${title}`} />
            ) : (
              <a
                className="btn-like inline-flex items-center justify-center rounded-[10px] border border-[var(--accent)] px-4 py-2.5 text-sm font-semibold text-[var(--accent-2)]"
                href={src}
                target="_blank"
                rel="noopener"
              >
                Ver vídeo curto de {title}
              </a>
            )}
            <figcaption className="mt-1.5 text-xs text-[var(--dim)]">
              Vídeo: {v.credito} · Fonte:{" "}
              {v.fonteUrl ? (
                <a className="underline decoration-[var(--accent)] underline-offset-2" href={v.fonteUrl} target="_blank" rel="noopener">
                  {v.fonte}
                </a>
              ) : (
                v.fonte
              )}
            </figcaption>
          </figure>
        );
      })}
      {box !== null && boxFoto && (
        <div
          className="fixed inset-0 z-[90] flex flex-col bg-black/95"
          role="dialog"
          aria-modal="true"
          aria-label={`Fotos de ${title}`}
          onClick={() => setBox(null)}
        >
          <div className="flex items-center justify-between px-4 py-3 text-white">
            <span className="text-sm font-semibold">
              {Math.min(box, fotosOk.length - 1) + 1} / {fotosOk.length}
            </span>
            <span className="min-w-0 flex-1 truncate px-3 text-center text-sm text-white/70">{title}</span>
            <button
              type="button"
              onClick={() => setBox(null)}
              aria-label="Fechar as fotos"
              className="rounded-full border border-white/40 px-3.5 py-1.5 text-sm font-semibold text-white"
            >
              Fechar ✕
            </button>
          </div>
          <div className="relative flex min-h-0 flex-1 items-center justify-center px-2">
            <img
              src={mediaSrc(boxFoto) ?? ""}
              alt={captionFromAlt(boxFoto.alt) ?? `Foto real de ${title}`}
              className="max-h-full max-w-full rounded-[8px] object-contain"
              onClick={(e) => e.stopPropagation()}
              onError={() => markBroken(boxFoto)}
            />
            {fotosOk.length > 1 && (
              <>
                <button
                  type="button"
                  aria-label="Foto anterior"
                  onClick={(e) => {
                    e.stopPropagation();
                    setBox((b) => (b === null ? b : (b - 1 + fotosOk.length) % fotosOk.length));
                  }}
                  className="absolute left-2 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 text-2xl font-bold text-white"
                >
                  ‹
                </button>
                <button
                  type="button"
                  aria-label="Próxima foto"
                  onClick={(e) => {
                    e.stopPropagation();
                    setBox((b) => (b === null ? b : (b + 1) % fotosOk.length));
                  }}
                  className="absolute right-2 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 text-2xl font-bold text-white"
                >
                  ›
                </button>
              </>
            )}
          </div>
          <p className="px-4 pb-5 pt-2 text-center text-xs text-white/75">
            {captionFromAlt(boxFoto.alt) ? `${captionFromAlt(boxFoto.alt)}. ` : ""}Foto: {boxFoto.credito} · Fonte: {boxFoto.fonte}
          </p>
        </div>
      )}
    </div>
  );
}


// ---------------------------------------------------------------------------
// "Chamar Uber / Chamar 99": ride-hailing buttons inside the ecosystem.
// Uber has an official universal link (developer.uber.com deep linking):
// pickup=my_location starts from wherever the client is, dropoff carries
// coordinates + name/address when we have them; without the app it falls
// back to Uber's mobile web / store. Confirmation and payment happen inside
// Uber. 99 publishes no destination deep link, so the button copies the
// destination address and opens the 99 app store page / site — the client
// pastes it into "Para onde vamos?" (the copy says exactly that).

export function uberUrl(dest: { name: string; address?: string | null; lat?: number | null; lon?: number | null }): string {
  const params = new URLSearchParams();
  params.set("action", "setPickup");
  params.set("pickup", "my_location");
  if (dest.lat != null && dest.lon != null) {
    params.set("dropoff[latitude]", String(dest.lat));
    params.set("dropoff[longitude]", String(dest.lon));
  }
  params.set("dropoff[nickname]", dest.name);
  params.set("dropoff[formatted_address]", dest.address ? `${dest.name}, ${dest.address}` : dest.name);
  return `https://m.uber.com/ul/?${params.toString()}`;
}

const NINETY_NINE_ANDROID = "https://play.google.com/store/apps/details?id=com.taxis99&hl=pt_BR&gl=US";
const NINETY_NINE_IOS = "https://apps.apple.com/us/app/99-rides-food-pay/id553663691?platform=ipad";
const NINETY_NINE_WEB = "https://99app.com/passageiro/99moto/";

export function RideButtons({
  destName,
  address,
  lat,
  lon,
}: {
  destName: string;
  address?: string | null;
  lat?: number | null;
  lon?: number | null;
}) {
  const [copied, setCopied] = useState(false);
  const destinationText = address ? `${destName}, ${address}` : destName;

  const open99 = async () => {
    try {
      await navigator.clipboard.writeText(destinationText);
      setCopied(true);
    } catch {
      setCopied(false);
    }
    const ua = navigator.userAgent;
    const url = /android/i.test(ua) ? NINETY_NINE_ANDROID : /iphone|ipad|ipod/i.test(ua) ? NINETY_NINE_IOS : NINETY_NINE_WEB;
    window.open(url, "_blank", "noopener");
  };

  const btnCls =
    "btn-like inline-flex flex-1 items-center justify-center rounded-[10px] border border-[var(--accent)] px-4 py-2.5 text-sm font-semibold text-[var(--accent-2)]";
  return (
    <div className="mt-3">
      <div className="flex gap-2">
        <a className={btnCls} href={uberUrl({ name: destName, address, lat, lon })} target="_blank" rel="noopener" aria-label={`Chamar Uber para ${destName}`}>
          Chamar Uber
        </a>
        <button type="button" className={btnCls} onClick={open99} aria-label={`Chamar 99 para ${destName}`}>
          Chamar 99
        </button>
      </div>
      <p className="mt-1.5 text-xs text-[var(--dim)]" role={copied ? "status" : undefined}>
        {copied
          ? `Endereço de ${destName} copiado — cole em "Para onde vamos?" no aplicativo da 99.`
          : "O Uber abre já com o destino preenchido, saindo de onde você estiver. A 99 não aceita destino por link: copiamos o endereço para você colar em \"Para onde vamos?\". Confirmação e pagamento acontecem dentro de cada aplicativo."}
      </p>
    </div>
  );
}

export type Catalog = ApiResponse<typeof api, "getCatalog">;
export type Client = NonNullable<ApiResponse<typeof api, "getSession">["client"]>;
export type TripResult = ApiResponse<typeof api, "searchTrip">["results"][number];
export type Hotel = ApiResponse<typeof api, "listHotels">["hotels"][number];
export type Estab = ApiResponse<typeof api, "listEstablishments">["establishments"][number];
export type NearbyEstab = ApiResponse<typeof api, "nearbyRestaurants">["restaurants"][number];
export type SearchData = ApiResponse<typeof api, "searchTrip">;
export type Tour = ApiResponse<typeof api, "listTours">["tours"][number];
export type Itinerary = ApiResponse<typeof api, "buildItinerary">;
export type ItineraryItem = Itinerary["items"][number];
export type RouteData = ApiResponse<typeof api, "planRoute">;
export type OwnerData = ApiResponse<typeof api, "ownerData">;

export const MACROS: { id: string; label: string }[] = [
  { id: "nordeste", label: "Nordeste" },
  { id: "norte", label: "Norte" },
  { id: "centro-oeste", label: "Centro-Oeste" },
  { id: "sudeste", label: "Sudeste" },
  { id: "sul", label: "Sul" },
  { id: "internacional", label: "Internacional" },
];

export const PROFILES: { id: string; label: string }[] = [
  { id: "economica", label: "Aconchego — diária até R$ 250" },
  { id: "intermediaria", label: "Conforto — diária de R$ 251 a R$ 600" },
  { id: "premium", label: "Premium — diária acima de R$ 600" },
];

export const TRANSPORTS: { id: string; label: string }[] = [
  { id: "auto", label: "Melhor opção (avião ou terra)" },
  { id: "voo", label: "Avião" },
  { id: "carro", label: "Carro a combustão" },
  { id: "eletrico", label: "Carro elétrico" },
];

export const TICKET_BANDS: { id: number; label: string }[] = [
  { id: 0, label: "Até R$ 60 por pessoa" },
  { id: 1, label: "De R$ 60 a R$ 120 por pessoa" },
  { id: 2, label: "Acima de R$ 120 por pessoa" },
];

/**
 * "Onde eu estou" / "minha localização" / "aqui" typed as an origin means
 * "use my current GPS position" — the client never has to type the full
 * address of where they are. Accent- and case-insensitive, whole-field match
 * only, so a real address containing one of these words is never hijacked.
 */
export function isHereExpression(text: string): boolean {
  const t = text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9 ]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  return /^(de |da |do |sair )?(onde (eu )?(estou|to)|minha (localizacao|posicao)( atual)?|(localizacao|posicao) atual|aqui( mesmo)?|daqui|estou aqui|eu estou aqui|meu local|local onde (eu )?estou|gps)$/.test(
    t,
  );
}

export function fmtBRL(v: number | null | undefined): string {
  if (v === null || v === undefined) return "a confirmar";
  return v.toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });
}

export function fmtDateTime(iso: string): string {
  return new Date(iso).toLocaleString("pt-BR", { day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit" });
}

export function fmtDate(iso: string | null): string {
  if (!iso) return "—";
  const d = new Date(`${iso}T00:00:00`);
  return Number.isNaN(d.getTime()) ? iso : d.toLocaleDateString("pt-BR");
}

export function getClientToken(): string | null {
  try {
    return localStorage.getItem("axis_client_token");
  } catch {
    return null;
  }
}
export function setClientToken(token: string | null) {
  try {
    if (token) localStorage.setItem("axis_client_token", token);
    else localStorage.removeItem("axis_client_token");
  } catch {
    /* armazenamento indisponível */
  }
}
export function getOwnerToken(): string | null {
  try {
    return sessionStorage.getItem("axis_owner_token") ?? localStorage.getItem("axis_owner_token");
  } catch {
    return null;
  }
}
export function setOwnerToken(token: string | null) {
  try {
    if (token) {
      sessionStorage.setItem("axis_owner_token", token);
      // Aparelho do proprietário (29/12/2026): o atalho da tela inicial
      // abre o PWA pelo start_url, que ignora o #/interno-axis — então o
      // aparelho onde ele já entrou com a senha passa a abrir direto na
      // Área do Proprietário (ver App.tsx) e a sessão fica guardada no
      // aparelho (localStorage), sem pedir a senha a cada abertura.
      // Pedido dele em 29/12/2026 16:51. Sair da área ou desligar a
      // abertura direta apaga a sessão guardada.
      localStorage.setItem("axis_owner_device", "1");
      localStorage.setItem("axis_owner_token", token);
    } else {
      sessionStorage.removeItem("axis_owner_token");
      localStorage.removeItem("axis_owner_token");
    }
  } catch {
    /* armazenamento indisponível */
  }
}
export function isOwnerDevice(): boolean {
  try {
    return localStorage.getItem("axis_owner_device") === "1";
  } catch {
    return false;
  }
}
export function clearOwnerDevice() {
  try {
    localStorage.removeItem("axis_owner_device");
    localStorage.removeItem("axis_owner_token");
  } catch {
    /* armazenamento indisponível */
  }
}

// ---------------------------------------------------------------------------
// Light identification at the contact moment (owner rule, 12/12/2026):
// the search stays fully open and EVERY contact with an establishment is
// registered on the server first — with or without an account. A logged-in
// client is linked automatically by the server. A visitor is ASKED, once,
// for just a name and a WhatsApp ("para a pousada identificar a sua
// reserva") — no password, no account, no form. The answer (given or
// declined) is remembered on this device so later contacts never ask
// again; declining never blocks the contact, the referral is simply
// registered as an unnamed visitor.

export type GuestId = { name: string; whats: string };

type GuestChoice = { kind: "given"; guest: GuestId } | { kind: "anon" } | { kind: "unknown" };

function readGuestChoice(): GuestChoice {
  try {
    const name = localStorage.getItem("axis_guest_name");
    const whats = localStorage.getItem("axis_guest_whats");
    if (name && whats) return { kind: "given", guest: { name, whats } };
    if (localStorage.getItem("axis_guest_anon")) return { kind: "anon" };
  } catch {
    /* armazenamento indisponível */
  }
  return { kind: "unknown" };
}

function writeGuestChoice(guest: GuestId | null) {
  try {
    if (guest) {
      localStorage.setItem("axis_guest_name", guest.name);
      localStorage.setItem("axis_guest_whats", guest.whats);
      localStorage.removeItem("axis_guest_anon");
    } else {
      localStorage.setItem("axis_guest_anon", "1");
    }
  } catch {
    /* armazenamento indisponível */
  }
}

function GuestIdPrompt({
  placeLabel,
  onDone,
  onCancel,
}: {
  placeLabel: string;
  onDone: (guest: GuestId | null) => void;
  onCancel: () => void;
}) {
  const [name, setName] = useState("");
  const [whats, setWhats] = useState("");
  const valid = name.trim().length >= 2 && whats.replace(/\D/g, "").length >= 10;
  return (
    <div className="mt-3 rounded-[10px] border border-[var(--accent)] bg-[var(--surface-2)] p-3">
      <p className="text-sm">
        Para {placeLabel} identificar a sua reserva, deixe o seu nome e o seu WhatsApp. É só isso — <strong>não é cadastro</strong>: sem
        senha, sem e-mail, sem criar conta. Serve para a casa saber quem está falando quando a conversa começar.
      </p>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <Field label="Seu nome">
          <input
            className={inputCls}
            value={name}
            onChange={(e) => setName(e.target.value)}
            aria-label="Seu nome para a casa identificar a reserva"
            placeholder="Como a casa te chama?"
            autoComplete="name"
          />
        </Field>
        <Field label="Seu WhatsApp">
          <input
            className={inputCls}
            value={whats}
            onChange={(e) => setWhats(e.target.value)}
            aria-label="Seu WhatsApp para a casa identificar a reserva"
            placeholder="(84) 99999-9999"
            inputMode="tel"
            autoComplete="tel"
          />
        </Field>
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        <GoldButton onClick={() => onDone({ name: name.trim(), whats: whats.trim() })} disabled={!valid}>
          Continuar para o contato
        </GoldButton>
        <GhostButton onClick={() => onDone(null)}>Continuar sem informar</GhostButton>
        <GhostButton onClick={onCancel}>Voltar</GhostButton>
      </div>
      <p className="mt-2 text-xs text-[var(--dim)]">
        Se continuar sem informar, o contato abre do mesmo jeito — a procura fica registrada, só que sem o seu nome.
      </p>
    </div>
  );
}

// Gate used by every public contact button (hotel, tour, restaurant,
// itinerary). Logged-in clients never see it (cards call it only when
// there is no client token). Usage:
//   const guestGate = useGuestGate();
//   guestGate.gate((guest) => fireContact(guest), "a pousada");
//   ...and render {guestGate.prompt} inside the card.
export function useGuestGate() {
  const [choice, setChoice] = useState<GuestChoice>(() => readGuestChoice());
  const [promptOpen, setPromptOpen] = useState(false);
  const [placeLabel, setPlaceLabel] = useState("a pousada");
  const pendingRef = useRef<((guest: GuestId | null) => void) | null>(null);

  const gate = (fn: (guest: GuestId | null) => void, label: string) => {
    if (choice.kind === "given") {
      fn(choice.guest);
      return;
    }
    if (choice.kind === "anon") {
      fn(null);
      return;
    }
    pendingRef.current = fn;
    setPlaceLabel(label);
    setPromptOpen(true);
  };

  const finish = (guest: GuestId | null) => {
    writeGuestChoice(guest);
    setChoice(guest ? { kind: "given", guest } : { kind: "anon" });
    setPromptOpen(false);
    const fn = pendingRef.current;
    pendingRef.current = null;
    if (fn) fn(guest);
  };

  const cancel = () => {
    setPromptOpen(false);
    pendingRef.current = null;
  };

  const prompt = promptOpen ? <GuestIdPrompt placeLabel={placeLabel} onDone={finish} onCancel={cancel} /> : null;

  return { gate, prompt };
}

// ---------------------------------------------------------------------------
// "Você está em: <estabelecimento>" — identification of the establishment
// at the person's GPS position (owner request, 12/12/2026). When the app
// resolves the GPS, the placeHere server action looks for commerce around
// the point (~150 m) in two sources — our own catalog (verified
// coordinates) and Google Places — and when the nearest qualifying
// establishment is close enough (per source, see PLACE_HERE_MAX_M), the
// origin label names IT ("Você está em: Pousada Bugaendrus — Touros/RN")
// instead of the street address. In a residence — no commerce glued to
// the coordinates — the label stays the reverse-geocoded place name,
// exactly as before.
//
// GOLDEN RULE: the identification changes ONLY the displayed label. The
// coordinates used by every calculation (distances, routes, radius) are
// always the raw GPS ones — the point never "sticks" to the establishment.
//
// Usage in a surface that resolves GPS (search origin, "Restaurantes
// perto de você", "Ir agora"):
//   const placeHere = usePlaceHere();
//   ...after the position arrives, alongside the reverse geocode:
//   const found = await placeHere.identify(coords);
//   const label = found ? placeHereLabel(found) : reverseLabel;
//   ...and render <PlaceSwitcher candidates={placeHere.candidates}
//   current={placeHere.place} onPick={...} /> under the location label,
//   with an onPick that applies the new label to the surface's own state.
export type PlaceHerePlace = Awaited<ReturnType<typeof api.placeHere>>["places"][number];

/** Display label of an establishment: "Nome — Cidade/UF" (the city part
 * only when the server could read it from the address). */
export function placeHereLabel(place: PlaceHerePlace): string {
  return place.cityUf ? `${place.name} — ${place.cityUf}` : place.name;
}

// The auto-naming threshold depends on the candidate's source. A Google
// pin can sit far inside a large property (the owner's real test at the
// Bugaendrus Paradise, 12/12/2026: the app stayed silent), so a Google
// candidate only names the place when really glued to the point (~60 m).
// Our own catalog coordinates are team-verified and may sit anywhere
// inside the property, so an internal candidate names it within ~120 m.
// Beyond the source threshold (or with no candidate) the surface keeps
// the reverse-geocoded place name.
const PLACE_HERE_MAX_M: Record<PlaceHerePlace["source"], number> = { google: 60, axis: 120 };

/** The establishment that names the position: the nearest candidate that
 * is within ITS source threshold, or null when none qualifies. */
function autoPlaceHere(candidates: PlaceHerePlace[]): PlaceHerePlace | null {
  return candidates.find((c) => c.distanceM <= PLACE_HERE_MAX_M[c.source]) ?? null;
}

export function usePlaceHere() {
  const [candidates, setCandidates] = useState<PlaceHerePlace[]>([]);
  const [picked, setPicked] = useState<PlaceHerePlace | null>(null);
  const seqRef = useRef(0);

  const reset = () => {
    seqRef.current += 1;
    setCandidates([]);
    setPicked(null);
  };

  // Asks the server who is around this point. Resolves with the
  // establishment that names the position (the nearest candidate within
  // its source threshold) or null when there is none — the caller then
  // falls back to the reverse label. Any failure also resolves null:
  // identifying the place is a courtesy, never an error on screen.
  const identify = async (coords: { lat: number; lon: number }): Promise<PlaceHerePlace | null> => {
    const seq = ++seqRef.current;
    setPicked(null);
    try {
      const res = await api.placeHere(coords);
      if (seq !== seqRef.current) return null;
      setCandidates(res.places);
      return autoPlaceHere(res.places);
    } catch {
      if (seq === seqRef.current) setCandidates([]);
      return null;
    }
  };

  const auto = autoPlaceHere(candidates);
  const place = picked ?? auto;

  // Manual switch ("Está em outro lugar?"): changes only the label — the
  // surface applies the returned label to its own state; coordinates in
  // use stay the GPS ones.
  const pick = (candidate: PlaceHerePlace): string => {
    setPicked(candidate);
    return placeHereLabel(candidate);
  };

  return { candidates, place, label: place ? placeHereLabel(place) : null, identify, pick, reset };
}

// The discreet switcher shown under the location label when 2+
// establishments are glued to the position (a shopping mall, a commerce
// street): the nearest one is presented as "where you are", and one tap on
// "Está em outro lugar?" lists the neighbors to switch the label.
export function PlaceSwitcher({
  candidates,
  current,
  onPick,
}: {
  candidates: PlaceHerePlace[];
  current: PlaceHerePlace | null;
  onPick: (place: PlaceHerePlace) => void;
}) {
  const [open, setOpen] = useState(false);
  if (!current || candidates.length < 2) return null;
  return (
    <div className="mt-1.5">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="text-sm text-[var(--dim)] underline decoration-dotted underline-offset-4"
      >
        Está em outro lugar?
      </button>
      {open && (
        <div className="mt-2 flex flex-wrap gap-2" role="group" aria-label="Estabelecimentos próximos da sua posição">
          {candidates.map((c) => {
            const isCurrent = current.name === c.name && current.lat === c.lat && current.lng === c.lng;
            return (
              <button
                key={`${c.name}-${c.lat}-${c.lng}`}
                type="button"
                aria-pressed={isCurrent}
                onClick={() => {
                  onPick(c);
                  setOpen(false);
                }}
                className={`rounded-full px-3 py-1.5 text-xs font-medium ${isCurrent ? "bg-[var(--accent)] text-[var(--on-accent)]" : "border border-[var(--border)]"}`}
              >
                {c.name} · a {c.distanceM} m
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

export const inputCls =
  "w-full rounded-[10px] border border-[var(--border)] bg-[var(--surface-2)] px-3 py-2.5 text-[var(--text)] placeholder:text-[var(--dim)] focus:border-[var(--accent)] focus:outline-none";

export function Field({ label, children, hint }: { label: string; children: ReactNode; hint?: string }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-[var(--text)]">{label}</span>
      {children}
      {hint && <span className="mt-1 block text-xs text-[var(--dim)]">{hint}</span>}
    </label>
  );
}

export function GoldButton({
  children,
  onClick,
  disabled,
  type,
}: {
  children: ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  type?: "button" | "submit";
}) {
  return (
    <button
      type={type ?? "button"}
      onClick={onClick}
      disabled={disabled}
      className="btn-like inline-flex items-center justify-center gap-2 rounded-[10px] bg-[var(--accent)] px-5 py-2.5 font-semibold text-[var(--on-accent)] transition-opacity disabled:cursor-not-allowed disabled:opacity-40"
    >
      {children}
    </button>
  );
}

/**
 * Botão dourado de envio pelo WhatsApp da própria pessoa, exibido junto
 * do bloco do registro/voucher nas fichas (hotel, restaurante, passeio)
 * — ordem de Adelci, 20/12/2026. A abertura automática do wa.me acontece
 * depois da resposta do servidor (fora do toque) e o navegador do
 * celular pode bloqueá-la como pop-up: o voucher nasce e o WhatsApp não
 * abre (caso real do Valdeir, 20/12/2026). Este botão é um link direto
 * com a MESMA mensagem pronta que o servidor devolveu — o toque da
 * pessoa nunca é bloqueado; resta só apertar "enviar" no WhatsApp.
 */
export function WhatsSendButton({ url }: { url: string }) {
  return (
    <div className="mt-2">
      <a
        className="btn-like inline-flex w-full items-center justify-center gap-2 rounded-[10px] bg-[var(--accent)] px-5 py-3 font-semibold text-[var(--on-accent)]"
        href={url}
        target="_blank"
        rel="noopener"
      >
        Enviar a mensagem à casa pelo seu WhatsApp
      </a>
      <p className="mt-1 text-xs text-[var(--dim)]">
        Se o WhatsApp não abriu sozinho, toque aqui — a mensagem já vai pronta, é só enviar.
      </p>
    </div>
  );
}

export function GhostButton({
  children,
  onClick,
  disabled,
  "aria-expanded": ariaExpanded,
}: {
  children: ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  "aria-expanded"?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-expanded={ariaExpanded}
      disabled={disabled}
      className="btn-like inline-flex items-center justify-center gap-2 rounded-[10px] border border-[var(--border)] bg-transparent px-4 py-2.5 font-medium text-[var(--text)] transition-opacity disabled:cursor-not-allowed disabled:opacity-40"
    >
      {children}
    </button>
  );
}

/**
 * Golden signup call-to-action card (owner's order, 19/12/2026: the
 * cadastro "precisa ficar visível" — he could not find it himself).
 * Shown only to logged-out visitors, at the end of the search results
 * and at the end of the roteiro section; the button scrolls to the
 * home's cadastro section, the same mechanism as the top button.
 * Public copy only teases the cadastro ("condições especiais para
 * cadastrados") — never percentages or campaign conditions.
 */
export function SignupCtaCard({
  title,
  text,
  onSignup,
}: {
  title: string;
  text: string;
  onSignup: () => void;
}) {
  return (
    <div className="mt-6 rounded-[var(--radius)] border border-[var(--accent)] bg-[var(--surface)] p-5">
      <h3 className="font-display text-xl font-semibold">{title}</h3>
      <p className="mt-1 text-sm text-[var(--dim)]">{text}</p>
      <div className="mt-4">
        <GoldButton onClick={onSignup}>Criar meu cadastro</GoldButton>
      </div>
    </div>
  );
}

/**
 * Aviso de período dos valores (decisão do proprietário, 19/12/2026):
 * a pesquisa NÃO ganha seletor de período — não faz sentido a pessoa
 * escolher o período e receber o mesmo valor genérico. Os valores
 * exibidos são referência do MÊS DA CONSULTA; para outro período, os
 * valores mudam e quem confirma é a casa, direto pelos contatos da
 * ficha (sem duplicar botões de contato aqui). Mês e ano são
 * calculados da data atual a cada exibição, nunca fixos no código.
 * Aparece sob os totais da pesquisa e no fechamento do roteiro.
 */
export function ReferenceValuesNotice({ className }: { className?: string }) {
  const now = new Date();
  const month = new Intl.DateTimeFormat("pt-BR", { month: "long" }).format(now);
  return (
    <p className={`text-xs leading-relaxed text-[var(--dim)] ${className ?? ""}`}>
      Valores de referência de {month} de {now.getFullYear()} — para outros períodos, os valores mudam; em
      feriados e alta temporada (Carnaval, Réveillon e feriadões), sobem bem acima desta referência: fale
      direto com a casa, pelos contatos da ficha.
    </p>
  );
}

/**
 * Referência dupla — linha de ALTA TEMPORADA (decisão do proprietário,
 * 19/12/2026): quando o destino tem a diária de alta capturada pela
 * atualização mensal (a fonte oficial publica as duas tabelas e as duas
 * foram coletadas), os totais ganham UMA linha informativa logo abaixo
 * desta. O total NÃO é recalculado com o valor de alta: o total nasce da
 * mediana das casas da categoria, e misturar a média de alta do destino
 * nele geraria um total incoerente. Sem valor de alta, o chamador não
 * renderiza nada — zero mudança visual nos destinos atuais.
 */
export function HighSeasonReferenceLine({
  value,
  note,
  className,
}: {
  value: number;
  note?: string | null;
  className?: string;
}) {
  return (
    <p className={`text-xs leading-relaxed text-[var(--dim)] ${className ?? ""}`}>
      Referência de alta temporada neste destino: {fmtBRL(value)}/noite
      {note ? ` (${note})` : ""} — o total acima é a referência de dias comuns.
    </p>
  );
}

/**
 * Verdict pill. The seal follows the ruler faithfully (owner's decision,
 * 13/12/2026): APROVADO ≥ 0,72 · ALERTA reads "APROVADO COM RESERVA"
 * (0,50–0,72) · REJEITADO < 0,50 — in EVERY flow, including when the
 * client chose the destination. The app still never blocks or swaps the
 * chosen destination (it opens first, with the concrete motives); it
 * just no longer softens the seal.
 */
export function StatusPill({ status }: { status: string }) {
  const label =
    status === "APROVADO" ? "APROVADO" : status === "ALERTA" ? "APROVADO COM RESERVA" : "REJEITADO";
  const color =
    label === "APROVADO" ? "var(--ok)" : label === "APROVADO COM RESERVA" ? "var(--warn)" : "var(--bad)";
  return (
    <span
      className="inline-block rounded-full px-3 py-1 text-xs font-bold tracking-wide"
      style={{ color, border: `1.5px solid ${color}` }}
    >
      {label}
    </span>
  );
}

/**
 * "Como chegar" row: Ir agora (route inside the app), Google Maps and Waze,
 * side by side, destination prefilled. Coordinates when confirmed; the
 * name/address text otherwise.
 */
export type GoNow = (dest: { text: string; lat: number | null; lon: number | null }) => void;

export function NavButtons({
  destName,
  address,
  lat,
  lon,
  onGoNow,
}: {
  destName: string;
  address?: string | null;
  lat?: number | null;
  lon?: number | null;
  onGoNow: GoNow;
}) {
  // Nota interna de coleta entre parênteses nunca vai para a rota nem
  // para os links de mapa (25/12/2026, caso Mi Secreto); o servidor já
  // limpa o endereço, isto é a segunda trava.
  const cleanAddress = address?.replace(/\([^()]*\)/g, " ").replace(/\s+/g, " ").replace(/[\s,—-]+$/g, "").trim();
  const destText = cleanAddress ? `${destName}, ${cleanAddress}` : destName;
  const hasCoords = lat != null && lon != null;
  const googleUrl = hasCoords
    ? `https://www.google.com/maps/dir/?api=1&destination=${lat},${lon}`
    : `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(destText)}`;
  const wazeUrl = hasCoords
    ? `https://waze.com/ul?ll=${lat},${lon}&navigate=yes`
    : `https://waze.com/ul?q=${encodeURIComponent(destText)}&navigate=yes`;
  const btnCls =
    "btn-like inline-flex flex-1 items-center justify-center rounded-[10px] border border-[var(--border)] px-3 py-2.5 text-sm font-semibold text-[var(--text)]";
  return (
    <div className="mt-3 flex gap-2">
      <button
        type="button"
        className="btn-like inline-flex flex-1 items-center justify-center rounded-[10px] bg-[var(--accent)] px-3 py-2.5 text-sm font-semibold text-[var(--on-accent)]"
        onClick={() => onGoNow({ text: destText, lat: lat ?? null, lon: lon ?? null })}
        aria-label={`Ir agora para ${destName} (rota dentro da Axis Viaje)`}
      >
        Ir agora
      </button>
      <a className={btnCls} href={googleUrl} target="_blank" rel="noopener" aria-label={`Navegar no Google Maps até ${destName}`}>
        Google Maps
      </a>
      <a className={btnCls} href={wazeUrl} target="_blank" rel="noopener" aria-label={`Navegar no Waze até ${destName}`}>
        Waze
      </a>
    </div>
  );
}

export function SectionTitle({ children, sub }: { children: ReactNode; sub?: string }) {
  return (
    <div className="mb-4">
      <h2 className="font-display text-2xl font-semibold text-[var(--text)]">{children}</h2>
      {sub && <p className="mt-1 text-sm text-[var(--dim)]">{sub}</p>}
      <div className="mt-3 h-px w-16 bg-[var(--accent)]" />
    </div>
  );
}

/**
 * Indicador padrão das áreas recolhíveis (pedido do proprietário,
 * 15/12/2026): a seta antiga era um glifo de texto pequeno (▾/▴ no
 * tamanho da fonte), quase imperceptível — a pessoa não percebia que
 * a barra era tocável. Agora é uma seta SVG de 24 px com traço grosso
 * dentro de um círculo dourado de 40 px (que também garante a área de
 * toque): bate o olho e já sabe que ali toca para abrir. Recolhido, a
 * seta aponta para baixo; ao abrir, ela gira para cima.
 * `onGold` inverte o contraste para as faixas que já nascem douradas
 * (a dos eletropostos no caminho): círculo escuro, seta dourada.
 */
export function ToggleChevron({ open, onGold = false }: { open: boolean; onGold?: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${
        onGold
          ? "bg-[var(--on-accent)] text-[var(--accent-2)]"
          : "bg-[var(--accent)] text-[var(--on-accent)]"
      }`}
    >
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`}
      >
        <path d="m6 9 6 6 6-6" />
      </svg>
    </span>
  );
}

/**
 * Variante enxuta do mesmo indicador para os botões de texto dos
 * cartões de passeio e de casa ("Ver fotos e detalhes"): a mesma seta
 * dourada de traço grosso, girando com o estado, mas sem o círculo de
 * 40 px — ali o convite já é o rótulo em palavras e o círculo
 * quebraria o layout compacto do cartão.
 */
export function InlineToggleChevron({ open }: { open: boolean }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`shrink-0 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

/**
 * ------------------------------------------------------------------
 * ESCOLHAS MARCADAS NA PÁGINA DO DESTINO (especificação de Adelci,
 * 16/12/2026 23:49 + 17/12/2026 00:01): seleção ÚNICA por tipo — um
 * hotel, um passeio e um restaurante marcados por destino — e troca
 * SEMPRE confirmada, nunca silenciosa. Ao pedir a marcação de outro
 * item já havendo um marcado do mesmo tipo, o cartão pergunta
 * "Você já tem um {tipo} escolhido: {atual}. Atualizar para {novo}?"
 * e só a confirmação troca; "Manter o atual" não muda nada. As
 * escolhas alimentam o roteiro do destino: o hotel marcado entra
 * como hospedagem e o passeio/restaurante marcados entram com
 * prioridade na montagem (ver buildItinerary: prefTourId/prefRestId).
 */
export interface MarkedChoice {
  id: number;
  name: string;
}

/** Hotel marcado: carrega as datas digitadas no cartão da casa — as
 * datas do cartão marcado SÃO as datas da escolha. */
export interface MarkedHotelChoice extends MarkedChoice {
  checkin: string;
  checkout: string;
}

/** Controle de marcação de UM cartão, montado por quem guarda a
 * seleção (a página do destino): `marked` = este cartão é o marcado;
 * `otherName` = nome do item marcado quando é OUTRO cartão. */
export interface MarkControl {
  marked: boolean;
  otherName: string | null;
  onMark: () => void;
  onUnmark: () => void;
}

/** Caixa de confirmação da troca — o texto é o da especificação do
 * proprietário; sem a confirmação dele, nada muda. */
export function SwapConfirmBox({
  kindLabel,
  currentName,
  newName,
  onConfirm,
  onCancel,
}: {
  kindLabel: string;
  currentName: string;
  newName: string;
  onConfirm: () => void;
  onCancel: () => void;
}) {
  return (
    <div className="mt-3 rounded-[10px] border border-[var(--accent)] bg-[var(--surface-2)] p-3">
      <p className="text-sm">
        Você já tem um {kindLabel} escolhido: <strong>{currentName}</strong>. Atualizar para{" "}
        <strong>{newName}</strong>?
      </p>
      <div className="mt-3 flex flex-wrap gap-2">
        <GoldButton onClick={onConfirm}>Confirmar a troca</GoldButton>
        <GhostButton onClick={onCancel}>Manter o atual</GhostButton>
      </div>
    </div>
  );
}

/**
 * Linha de marcação de um cartão (hotel, passeio ou restaurante):
 * - cartão marcado: etiqueta dourada "ESCOLHIDO" + botão Desmarcar;
 * - outro cartão marcado: o botão "Escolher este …" abre ANTES a
 *   SwapConfirmBox — a troca só acontece na confirmação;
 * - nada marcado: o botão marca direto.
 */
export function MarkChoiceControl({
  control,
  kindLabel,
  itemName,
}: {
  control: MarkControl;
  kindLabel: string;
  itemName: string;
}) {
  const [confirming, setConfirming] = useState(false);
  if (control.marked) {
    return (
      <div className="flex flex-wrap items-center gap-2">
        <span className="whitespace-nowrap rounded-full bg-[var(--accent)] px-2 py-0.5 text-xs font-bold text-[var(--on-accent)]">
          ESCOLHIDO
        </span>
        <GhostButton onClick={control.onUnmark}>Desmarcar</GhostButton>
      </div>
    );
  }
  if (confirming && control.otherName) {
    return (
      <SwapConfirmBox
        kindLabel={kindLabel}
        currentName={control.otherName}
        newName={itemName}
        onConfirm={() => {
          setConfirming(false);
          control.onMark();
        }}
        onCancel={() => setConfirming(false)}
      />
    );
  }
  return (
    <GhostButton
      onClick={() => {
        if (control.otherName) setConfirming(true);
        else control.onMark();
      }}
    >
      Escolher este {kindLabel}
    </GhostButton>
  );
}

/**
 * Lista recolhível no padrão aprovado pelo proprietário (14/12/2026, o
 * mesmo dos eletropostos e dos painéis de resultados): cabeçalho sempre
 * visível com título + contagem de itens, área de lista com altura
 * máxima (62vh) e rolagem própria, "Fechar ✕" no cabeçalho — acessível
 * enquanto a seção está aberta — e outro "Fechar ✕" no fim da lista.
 * Fechar recolhe para o cabeçalho sem mover a página: ninguém é
 * obrigado a rolar uma lista infinita para chegar às outras seções.
 * `defaultOpen` define como a seção nasce; quando `resetKey` muda
 * (troca de destino/resultado), ela volta a nascer nesse estado.
 *
 * Extensão de 14/12/2026 (ordem do proprietário: TODA lista pode
 * recuar — passeios, restaurantes, roteiro, tudo):
 * - `keepMounted`: ao fechar, os filhos NÃO desmontam — a área só é
 *   ocultada visualmente. É a variante do ROTEIRO: recolher não pode
 *   destruir o estado montado (itens trocados, sugestões aplicadas,
 *   mensagens de reserva, roteiro salvo).
 * - `summary`: com a seção recolhida, o cabeçalho mostra
 *   "Título — resumo" no lugar de "Título (N) — toque para ver"
 *   (ex.: o roteiro recolhido: "Seu roteiro — 3 dias · Total R$ X").
 * - `hint`: linha curta explicando o que a área faz, visível SÓ no
 *   estado recolhido, logo abaixo do cabeçalho (pedido do
 *   proprietário, 14/12/2026 20:29 — toda barra dourada recolhida
 *   explica em uma linha para que a área serve).
 */
export function CollapsibleListSection({
  title,
  count,
  defaultOpen = false,
  resetKey,
  keepMounted = false,
  summary,
  hint,
  children,
  className,
}: {
  title: ReactNode;
  count?: number | null;
  defaultOpen?: boolean;
  resetKey?: string | number | null;
  keepMounted?: boolean;
  summary?: ReactNode;
  hint?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  const [open, setOpen] = useState(defaultOpen);
  useEffect(() => {
    setOpen(defaultOpen);
  }, [resetKey, defaultOpen]);

  return (
    <div className={className}>
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          className="flex min-w-0 flex-1 items-center justify-between gap-3 text-left"
        >
          <span className="font-display text-2xl font-semibold text-[var(--text)]">
            {summary != null && !open ? (
              <>
                {title} — {summary}
              </>
            ) : (
              <>
                {/* Sem contagem conhecida, o título vai sozinho — o
                    antigo "(…)" parecia texto inacabado na tela
                    (auditoria de UX, 18/12/2026). */}
                {title}
                {count != null ? ` (${count})` : ""}
                {open ? "" : " — toque para ver"}
              </>
            )}
          </span>
          <ToggleChevron open={open} />
        </button>
        {open && (
          <GhostButton onClick={() => setOpen(false)} aria-expanded={true}>
            Fechar ✕
          </GhostButton>
        )}
      </div>
      {!open && hint != null && <p className="mt-1 text-sm text-[var(--dim)]">{hint}</p>}
      <div className="mt-3 h-px w-16 bg-[var(--accent)]" />
      {(open || keepMounted) && (
        <div
          className={`mt-4 max-h-[62vh] overflow-y-auto pr-1 pb-16${open ? "" : " hidden"}`}
          aria-hidden={!open || undefined}
        >
          {children}
          <div className="mt-4 text-center">
            <GhostButton onClick={() => setOpen(false)}>Fechar ✕</GhostButton>
          </div>
        </div>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Voucher na pesquisa + crédito Axis (decisões de Adelci, 29/12/2026).
// Texto honesto, sem letra miúda: cashback de 4% em crédito Axis, só para
// cliente cadastrado no contato com a casa; teto mensal de R$ 900 de
// crédito emitido muda o texto quando fecha; saldo visível desde a 1ª
// reserva, uso na 2ª; crédito em até 7 dias após o check-out confirmado.

export function getVisitorKey(): string {
  try {
    let key = localStorage.getItem("axis_visitor_key");
    if (!key) {
      key = `v-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 12)}`;
      localStorage.setItem("axis_visitor_key", key);
    }
    return key;
  } catch {
    return "v-sem-armazenamento";
  }
}

export function fmtCents(cents: number): string {
  return (cents / 100).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

/** Valor digitado em real ("1.234,56", "350,00", "350.00") -> número. Inválido = 0. */
export function parseMoneyInput(raw: string): number {
  const t = raw.trim().replace(/\s/g, "");
  if (!t) return 0;
  const normalized = t.includes(",") ? t.replace(/\./g, "").replace(",", ".") : t;
  const n = Number(normalized);
  return Number.isFinite(n) && n > 0 ? n : 0;
}

export type ResearchVoucher = ApiResponse<typeof api, "generateResearchVoucher">;

export function VoucherCard({ voucher, onGoSignup }: { voucher: ResearchVoucher; onGoSignup?: () => void }) {
  useEffect(() => {
    if (voucher.ok && voucher.code) {
      try { localStorage.setItem("axis_pending_voucher", voucher.code); } catch { /* sem armazenamento */ }
    }
  }, [voucher.ok, voucher.code]);
  if (!voucher.ok || !voucher.code) return null;
  const alvo = voucher.itemName ?? voucher.destName ?? "seu destino";
  return (
    <div className="mb-4 rounded-[var(--radius)] border border-[var(--accent)] bg-[var(--surface)] p-4">
      <p className="font-display text-lg font-semibold text-[var(--text)]">
        Seu voucher Axis Viaje — {alvo}
      </p>
      <p className="mt-1 text-sm text-[var(--dim)]">
        Código <strong className="text-[var(--text)]">{voucher.code}</strong>
        {voucher.expiresAt ? <> · válido até {new Date(voucher.expiresAt).toLocaleDateString("pt-BR")}</> : null}
      </p>
      {voucher.cashbackGuaranteed ? (
        <p className="mt-2 text-sm text-[var(--dim)]">
          Reservando direto com a casa pelo canal Axis Viaje e confirmada a estadia, você ganha{" "}
          <strong className="text-[var(--text)]">{voucher.cashbackPct}% de volta em crédito Axis</strong>, em até 7 dias
          após o check-out. O saldo fica visível na sua conta desde a primeira reserva e abate a partir da segunda.
          A vantagem é garantida pela Axis Viaje — não depende de desconto da casa. Para confirmar, você apresenta a
          comprovação de que esteve no estabelecimento (fatura ou nota da estadia, cupom ou nota do restaurante,
          comprovante da operadora do passeio); comprovante de Pix ou cartão, sozinho, não basta. Se a casa já tiver
          dado um desconto nesta reserva, vale a maior vantagem: o crédito não acumula com desconto da casa.
        </p>
      ) : (
        <p className="mt-2 text-sm text-[var(--dim)]">
          Neste mês, o teto de crédito Axis já foi atingido, então este voucher{" "}
          <strong className="text-[var(--text)]">não carrega a garantia de cashback</strong>. Ele continua valendo como
          seu código de contato direto com a casa por 12 meses.
        </p>
      )}
      {!voucher.registered && (
        <div className="mt-3">
          <p className="text-sm text-[var(--dim)]">
            O cashback é <strong className="text-[var(--text)]">só para cliente cadastrado</strong>: cadastre-se grátis
            antes de falar com a casa para guardar o voucher e garantir o crédito. Reserva feita sem cadastro não tem
            direito ao cashback.
          </p>
          {onGoSignup && (
            <div className="mt-2">
              <GoldButton onClick={onGoSignup}>Criar meu cadastro grátis</GoldButton>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export function AxisCreditSection() {
  const token = getClientToken();
  const credit = useQuery({
    queryKey: ["myAxisCredit", token],
    queryFn: () => api.myAxisCredit({ token: token ?? "" }),
    enabled: token !== null,
  });
  const [claimCode, setClaimCode] = useState("");
  const [claimValue, setClaimValue] = useState("");
  const [claimCheckout, setClaimCheckout] = useState("");
  const [proofType, setProofType] = useState("");
  const [proofRef, setProofRef] = useState("");
  const [houseDiscount, setHouseDiscount] = useState(false);
  const [claimMsg, setClaimMsg] = useState<string | null>(null);
  // Contestação do valor registrado pela casa parceira (Área do
  // Parceiro, 29/12/2026): formulário por registro, prazo de 48h.
  const [contestValueById, setContestValueById] = useState<Record<number, string>>({});
  const [contestNoteById, setContestNoteById] = useState<Record<number, string>>({});
  const [contestMsg, setContestMsg] = useState<string | null>(null);
  const [contestingId, setContestingId] = useState<number | null>(null);
  const d = credit.data?.ok ? credit.data : null;
  const claimable = (d?.vouchers ?? []).filter((v) => v.kind === "casa" && v.cashbackEligible && v.cashbackGuaranteed && v.status !== "confirmado");
  const selectedVoucher = claimable.find((v) => v.code === claimCode) ?? claimable[0];
  const effectiveCode = claimCode || selectedVoucher?.code || d?.vouchers[0]?.code || "";
  const needsPresencePhoto = selectedVoucher?.itemKind === "restaurante" || selectedVoucher?.itemKind === "passeio";
  const waText = effectiveCode
    ? `Olá, Axis Viaje! Segue a foto da comprovação de presença do meu voucher ${effectiveCode} para solicitar meu crédito Axis.${needsPresencePhoto ? " Envio também minha foto no local." : ""}`
    : "Olá, Axis Viaje! Quero enviar a comprovação de presença para solicitar meu crédito Axis.";
  const waHref = `https://wa.me/5584994833737?text=${encodeURIComponent(waText)}`;
  const proofOptions: Array<{ value: string; label: string }> =
    selectedVoucher?.itemKind === "restaurante"
      ? [
          { value: "cupom_fiscal", label: "Cupom fiscal (CNPJ, data e valor)" },
          { value: "nota_restaurante", label: "Nota do restaurante (CNPJ, data e valor)" },
        ]
      : selectedVoucher?.itemKind === "passeio"
        ? [{ value: "comprovante_operadora", label: "Comprovante da operadora (nome e data do passeio)" }]
        : [
            { value: "fatura_estadia", label: "Fatura da estadia (nome, datas e valor)" },
            { value: "nota_estadia", label: "Nota da estadia (nome, datas e valor)" },
          ];
  async function submitClaim() {
    if (!token) return;
    setClaimMsg(null);
    try {
      const res = await api.requestCreditConfirmation({
        token,
        code: effectiveCode,
        reservationValue: Number(claimValue.replace(",", ".")) || 0,
        checkout: claimCheckout,
        note: null,
        proofType: proofType as "fatura_estadia" | "nota_estadia" | "cupom_fiscal" | "nota_restaurante" | "comprovante_operadora",
        proofRef: proofRef.trim(),
        houseDiscountApplied: houseDiscount,
        houseDiscountNote: null,
      });
      setClaimMsg(res.ok
        ? houseDiscount
          ? "Pedido registrado. Como a casa já deu desconto nesta reserva, vale a maior vantagem e o crédito não acumula — sua reserva conta normalmente na Axis Viaje."
          : `Pedido registrado. Agora toque no botão verde aqui embaixo e envie a foto do documento${needsPresencePhoto ? " e a sua foto no local" : ""} pelo WhatsApp, já com o código ${effectiveCode} na mensagem. Conferida a comprovação, seu crédito de ${fmtCents(res.expectedCreditCents ?? 0)} entra em até 7 dias após o check-out.`
        : (res.error ?? "Não foi possível registrar."));
      if (res.ok) void credit.refetch();
    } catch {
      setClaimMsg("Não foi possível registrar agora. Tente de novo.");
    }
  }
  async function submitContest(recordId: number, code: string) {
    if (!token) return;
    setContestMsg(null);
    setContestingId(recordId);
    try {
      const claimed = parseMoneyInput(contestValueById[recordId] ?? "");
      const res = await api.contestPartnerRecord({
        token,
        recordId,
        code,
        note: (contestNoteById[recordId] ?? "").trim() || null,
        claimedValue: claimed > 0 ? claimed : null,
      });
      setContestMsg(
        res.ok
          ? `Contestação registrada para o voucher ${code}. A Axis Viaje confere com a casa e resolve — o valor e o crédito não mudam sozinhos.`
          : (res.error ?? "Não foi possível contestar agora."),
      );
      if (res.ok) void credit.refetch();
    } catch {
      setContestMsg("Não foi possível contestar agora. Tente de novo.");
    } finally {
      setContestingId(null);
    }
  }
  const caps = d?.claimCapsCents;
  return (
    <div className="mt-4 rounded-[10px] border border-[var(--border)] p-4">
      <p className="font-display text-lg font-semibold text-[var(--text)]">Meu crédito Axis</p>
      {!token ? (
        <p className="mt-1 text-sm text-[var(--dim)]">
          O cashback de 4% em crédito Axis é <strong className="text-[var(--text)]">só para cliente cadastrado</strong>.
          Crie seu cadastro grátis ou entre na sua conta para guardar o voucher, solicitar o crédito e ver o saldo aqui.
        </p>
      ) : credit.isLoading ? (
        <p className="mt-1 text-sm text-[var(--dim)]">Carregando seu crédito…</p>
      ) : !d ? (
        <p className="mt-1 text-sm text-[var(--dim)]">{credit.data?.error ?? "Não foi possível carregar seu crédito agora. Saia e entre de novo no cadastro."}</p>
      ) : (
        <>
          <p className="mt-1 text-sm text-[var(--dim)]">
            Saldo liberado: <strong className="text-[var(--text)]">{fmtCents(d.balanceCents)}</strong>
            {d.pendingCents > 0 ? <> · a liberar: {fmtCents(d.pendingCents)} (até 7 dias após o check-out)</> : null}
            {d.nextExpiry ? <> · validade mais próxima: {new Date(d.nextExpiry).toLocaleDateString("pt-BR")}</> : null}
          </p>
          <p className="mt-1 text-sm text-[var(--dim)]">
            {d.canUse
              ? "Uso liberado: o crédito abate sua próxima reserva direta pela Axis Viaje."
              : "O saldo já é seu e fica visível aqui; o uso libera na sua segunda reserva (após a primeira confirmada)."}
          </p>
          {caps && (
            <p className="mt-1 text-sm text-[var(--dim)]">
              Crédito de {d.cashbackPct}% por reserva confirmada, com teto por pedido: até {fmtCents(caps.restaurante)} em
              restaurante, {fmtCents(caps.passeio)} em passeio e {fmtCents(caps.hospedagem)} em hospedagem.
            </p>
          )}
          {d.partnerRecords.length > 0 && (
            <div className="mt-4">
              <p className="font-display text-base font-semibold text-[var(--text)]">Registros da casa parceira</p>
              <p className="mt-1 text-sm text-[var(--dim)]">
                Quando você apresenta o voucher, a casa registra o valor pago. Confira: se o valor estiver errado,
                conteste em até 48h — sem contestação, o registro fica confirmado.
              </p>
              <ul className="mt-2 space-y-2">
                {d.partnerRecords.map((r) => (
                  <li key={r.id} className="rounded-[10px] border border-[var(--border)] p-3 text-sm">
                    <p>
                      <strong className="text-[var(--text)]">{r.code}</strong> — {r.itemName ?? "casa parceira"}
                      {r.destName ? ` (${r.destName})` : ""} · valor registrado{" "}
                      <strong className="text-[var(--text)]">{fmtCents(r.valueCents)}</strong> · crédito{" "}
                      {fmtCents(r.creditCents)} ·{" "}
                      {r.status === "contestado"
                        ? "contestado por você"
                        : r.status === "confirmado"
                          ? "confirmado"
                          : "aguardando o prazo de contestação"}
                      {r.houseDiscountApplied ? " · desconto da casa aplicado (crédito não acumula)" : ""}
                    </p>
                    {r.status === "registrado" && (
                      <>
                        <p className="mt-1 text-xs text-[var(--dim)]">
                          Você pode contestar até {new Date(r.contestDeadlineAt).toLocaleString("pt-BR", { day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit" })}.
                        </p>
                        <div className="mt-2 grid gap-2 sm:grid-cols-2">
                          <Field label="Valor que você pagou (R$)">
                            <input
                              className={inputCls}
                              type="text"
                              inputMode="decimal"
                              value={contestValueById[r.id] ?? ""}
                              onChange={(e) => setContestValueById((prev) => ({ ...prev, [r.id]: e.target.value }))}
                              placeholder="Ex.: 300,00"
                            />
                          </Field>
                          <Field label="O que houve (opcional)">
                            <input
                              className={inputCls}
                              value={contestNoteById[r.id] ?? ""}
                              onChange={(e) => setContestNoteById((prev) => ({ ...prev, [r.id]: e.target.value }))}
                              placeholder="Ex.: paguei no Pix o valor menor"
                            />
                          </Field>
                        </div>
                        <div className="mt-2">
                          <GhostButton
                            onClick={() => void submitContest(r.id, r.code)}
                            disabled={
                              contestingId === r.id ||
                              (parseMoneyInput(contestValueById[r.id] ?? "") <= 0 &&
                                !(contestNoteById[r.id] ?? "").trim())
                            }
                          >
                            Contestar valor registrado
                          </GhostButton>
                        </div>
                      </>
                    )}
                    {r.status === "contestado" && (
                      <p className="mt-1 text-xs text-[var(--dim)]">
                        Você contestou
                        {r.clientClaimedValueCents !== null
                          ? `: valor informado ${fmtCents(r.clientClaimedValueCents)}`
                          : ""}
                        {r.clientContestNote ? ` — “${r.clientContestNote}”` : ""}. A Axis Viaje resolve com a casa.
                      </p>
                    )}
                  </li>
                ))}
              </ul>
              {contestMsg && <p className="mt-2 text-sm text-[var(--dim)]">{contestMsg}</p>}
            </div>
          )}
          {d.vouchers.length > 0 && (
            <ul className="mt-3 space-y-1 text-sm text-[var(--dim)]">
              {d.vouchers.slice(0, 10).map((v) => (
                <li key={v.code}>
                  <strong className="text-[var(--text)]">{v.code}</strong> — {v.itemName ?? v.destName ?? "destino"} · {v.status} · válido até {new Date(v.expiresAt).toLocaleDateString("pt-BR")}
                  {!v.cashbackGuaranteed ? " · sem garantia de cashback (teto do mês)" : ""}
                  {v.kind === "casa" && !v.cashbackEligible ? " · contato sem cadastro: sem direito a cashback" : ""}
                </li>
              ))}
            </ul>
          )}
        </>
      )}

      <p className="mt-4 font-display text-base font-semibold text-[var(--text)]">Solicitar crédito</p>
      {(() => {
        const formEnabled = Boolean(token && d && claimable.length > 0);
        const aviso = !token
          ? "Precisa de cadastro e de um voucher válido para solicitar: crie seu cadastro grátis, gere o voucher pesquisando e fale com a casa já cadastrado."
          : !d
            ? "Carregando seus vouchers… O formulário libera quando houver um voucher válido."
            : claimable.length === 0
              ? d.vouchers.length === 0
                ? "Precisa de um voucher válido para solicitar: gere o voucher pesquisando um destino ou uma casa e fale com a casa já cadastrado. Depois da reserva, volte aqui e preencha este formulário."
                : "Precisa de um voucher válido para solicitar: o crédito nasce de voucher de casa (hospedagem, restaurante ou passeio), com contato feito já cadastrado e garantia de cashback. Gere o voucher pesquisando e fale com a casa já cadastrado."
              : null;
        const allProofOptions = selectedVoucher ? proofOptions : [
          { value: "fatura_estadia", label: "Fatura da estadia (nome, datas e valor)" },
          { value: "nota_estadia", label: "Nota da estadia (nome, datas e valor)" },
          { value: "cupom_fiscal", label: "Cupom fiscal (CNPJ, data e valor)" },
          { value: "nota_restaurante", label: "Nota do restaurante (CNPJ, data e valor)" },
          { value: "comprovante_operadora", label: "Comprovante da operadora (nome e data do passeio)" },
        ];
        return (
          <>
            {aviso && (
              <p className="mt-1 rounded-[10px] border border-[var(--border)] p-3 text-sm text-[var(--dim)]" role="status">
                {aviso}
              </p>
            )}
            <div className="mt-2 grid gap-3 sm:grid-cols-3" aria-disabled={!formEnabled}>
              <Field label="Código do voucher">
                {claimable.length > 0 ? (
                  <select className={inputCls} value={effectiveCode} disabled={!formEnabled} onChange={(e) => setClaimCode(e.target.value)}>
                    {claimable.map((v) => (
                      <option key={v.code} value={v.code}>{v.code} — {v.itemName ?? ""}</option>
                    ))}
                  </select>
                ) : (
                  <input className={inputCls} value={effectiveCode} disabled placeholder="Ex.: AXIS-2026-ABC123" readOnly />
                )}
              </Field>
              <Field label="Valor pago na reserva (R$)">
                <input className={inputCls} type="number" inputMode="decimal" value={claimValue} disabled={!formEnabled} onChange={(e) => setClaimValue(e.target.value)} placeholder="Ex.: 300,00" />
              </Field>
              <Field label="Data do check-out / visita">
                <input className={inputCls} type="date" value={claimCheckout} disabled={!formEnabled} onChange={(e) => setClaimCheckout(e.target.value)} />
              </Field>
              <Field label="Tipo de documento">
                <select className={inputCls} value={proofType} disabled={!formEnabled} onChange={(e) => setProofType(e.target.value)}>
                  <option value="">Escolha o documento…</option>
                  {allProofOptions.map((o) => (
                    <option key={o.value} value={o.value}>{o.label}</option>
                  ))}
                </select>
              </Field>
              <Field label="Dados do documento (número, data e valor)">
                <input className={inputCls} value={proofRef} disabled={!formEnabled} onChange={(e) => setProofRef(e.target.value)} placeholder="Ex.: nota 1234, 28/12/2026, R$ 300,00" />
              </Field>
              <div className="sm:col-span-3">
                <p className="mb-2 text-sm text-[var(--dim)]">
                  Comprovante de Pix ou cartão, sozinho, não prova que você esteve no estabelecimento.
                  {needsPresencePhoto
                    ? " Em restaurante e passeio, além do documento, é obrigatória a sua foto no local."
                    : ""}{" "}
                  Depois de enviar o pedido, toque no botão verde aqui embaixo: ele abre o WhatsApp da Axis Viaje já com o
                  código do voucher na mensagem, para você anexar a foto sem sair desta área.
                </p>
                <label className="mb-3 flex items-start gap-2 text-sm text-[var(--dim)]">
                  <input type="checkbox" checked={houseDiscount} disabled={!formEnabled} onChange={(e) => setHouseDiscount(e.target.checked)} className="mt-1" />
                  <span>A casa já me deu um desconto nesta reserva. Entendo que vale a maior vantagem: o crédito Axis não acumula com desconto da casa.</span>
                </label>
                <GoldButton onClick={() => void submitClaim()} disabled={!formEnabled || !effectiveCode || !claimValue || !claimCheckout || !proofType || proofRef.trim().length < 4}>
                  Solicitar crédito{d ? ` de ${d.cashbackPct}%` : ""}
                </GoldButton>
                {!formEnabled && (
                  <p className="mt-2 text-sm text-[var(--dim)]">O botão libera quando você tiver um voucher válido.</p>
                )}
                {claimMsg && <p className="mt-2 text-sm text-[var(--dim)]">{claimMsg}</p>}
              </div>
            </div>
          </>
        );
      })()}

      <div className="mt-4">
        <a
          href={waHref}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center justify-center rounded-[var(--radius)] bg-[#25D366] px-4 py-2 text-sm font-semibold text-[#06351c]"
        >
          Enviar foto da comprovação pelo WhatsApp{effectiveCode ? ` (${effectiveCode})` : ""}
        </a>
        <p className="mt-1 text-xs text-[var(--dim)]">
          Abre o WhatsApp da Axis Viaje, (84) 99483-3737, com a mensagem pronta{effectiveCode ? " e o código do voucher" : ""}.
          Anexe a foto do documento{needsPresencePhoto ? " e a sua foto no local" : ""} e envie.
        </p>
      </div>
    </div>
  );
}
