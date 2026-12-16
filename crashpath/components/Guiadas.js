// Página de guiadas en roca. Un solo diseño para /guiadas (es) y
// /en/guided-climbing (en); los textos viven en lib/guiadasCopy.js.
//
// Todo botón de contacto lleva `data-toque` (lib/toques.js) para saber si la
// página trae gente.
import Head from "next/head";
import styled, { createGlobalStyle } from "styled-components";
import Seo from "./Seo";
import LocalBusinessJsonLd from "./LocalBusinessJsonLd";
import { GUIADAS } from "../lib/guiadasCopy";

const t = {
  bg: "#E7E1D2",
  text: "#2B2620",
  muted: "#6B6257",
  border: "rgba(43,38,32,0.16)",
  panel: "rgba(255,255,255,0.55)",
  accent: "#9C4F24",
  accent2: "#C26A34",
  focus: "rgba(156,79,36,0.25)",
};

const MONO = `ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", monospace`;
const WHATSAPP = "573208608016";

// La foto del hero del landing es de roca exterior: aquí sí corresponde.
const heroMovil = "/landing/hero-2-movil.webp";
const heroEscritorio = "/landing/hero-2-escritorio.webp";

export const whatsappUrl = (mensaje) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(mensaje)}`;

/**
 * **negrita** → <b> y [[dato por llenar]] → resaltado, para que un dato que
 * falta se vea en la página y no se publique por descuido.
 */
function rich(texto) {
  return texto.split(/(\*\*[^*]+\*\*|\[\[[^\]]+\]\])/g).map((parte, i) => {
    if (parte.startsWith("**")) return <b key={i}>{parte.slice(2, -2)}</b>;
    if (parte.startsWith("[[")) return <Falta key={i}>{parte.slice(2, -2)}</Falta>;
    return parte;
  });
}

const GlobalStyle = createGlobalStyle`
  :root { color-scheme: light; }
  body {
    margin: 0;
    background: ${t.bg};
    color: ${t.text};
    -webkit-font-smoothing: antialiased;
    font-family: ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial;
  }
  a { color: inherit; text-decoration: none; }
  @media (prefers-reduced-motion: reduce) {
    * { transition: none !important; }
  }
`;

const Falta = styled.mark`
  background: #ffe066;
  color: #3a2f00;
  padding: 0 4px;
  border-radius: 4px;
  font-weight: 700;
`;

const Top = styled.nav`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  z-index: 3;
  display: flex;
  justify-content: space-between;
  padding: 16px;
  max-width: 1100px;
  margin: 0 auto;
`;

const TopLink = styled.a`
  font-family: ${MONO};
  font-size: 13px;
  color: rgba(255, 255, 255, 0.9);
  padding: 10px 12px;
  min-height: 44px;
  display: inline-flex;
  align-items: center;
  border-radius: 999px;
  background: rgba(0, 0, 0, 0.28);
  backdrop-filter: blur(8px);
  &:hover { background: rgba(0, 0, 0, 0.4); }
`;

const Hero = styled.header`
  position: relative;
  min-height: 78vh;
  display: grid;
  align-content: end;
  overflow: hidden;
  background: #000 url(${heroEscritorio}) center 35% / cover no-repeat;
  @media (max-width: 600px) {
    background-image: url(${heroMovil});
  }
  &::before {
    content: "";
    position: absolute;
    inset: 0;
    background: linear-gradient(180deg, rgba(0,0,0,0.15) 0%, rgba(0,0,0,0.25) 40%, rgba(0,0,0,0.8) 100%);
  }
`;

const HeroInner = styled.div`
  position: relative;
  z-index: 2;
  max-width: 820px;
  margin: 0 auto;
  padding: 96px 16px 40px;
  text-align: center;
  color: #fff;
`;

const Kicker = styled.div`
  font-family: ${MONO};
  font-size: 12px;
  letter-spacing: 0.16em;
  font-weight: 800;
  color: ${(p) => (p.$light ? "rgba(255,255,255,0.8)" : t.accent)};
`;

const H1 = styled.h1`
  margin: 12px 0 0;
  font-family: ui-serif, Georgia, "Times New Roman", serif;
  font-size: 36px;
  line-height: 1.05;
  letter-spacing: -0.02em;
  @media (min-width: 900px) { font-size: 58px; }
`;

const HeroSub = styled.p`
  margin: 14px auto 0;
  max-width: 56ch;
  font-size: 16px;
  line-height: 1.6;
  color: rgba(255, 255, 255, 0.86);
`;

const Btn = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: 50px;
  padding: 12px 22px;
  margin-top: 20px;
  border-radius: 14px;
  font-family: ${MONO};
  font-weight: 900;
  font-size: 14px;
  letter-spacing: 0.06em;
  color: #fff;
  background: linear-gradient(180deg, ${t.accent2}, ${t.accent});
  box-shadow: 0 14px 40px rgba(0, 0, 0, 0.25);
  transition: filter 160ms ease, transform 160ms ease;
  width: 100%;
  max-width: 360px;
  &:hover { filter: brightness(0.95); transform: translateY(-1px); }
  &:focus-visible { outline: none; box-shadow: 0 0 0 4px ${t.focus}; }
`;

const Note = styled.div`
  margin-top: 10px;
  font-size: 13px;
  color: ${(p) => (p.$light ? "rgba(255,255,255,0.72)" : t.muted)};
`;

const Section = styled.section`
  padding: 48px 16px;
  @media (min-width: 900px) { padding: 64px 18px; }
`;

const Inner = styled.div`
  max-width: 1000px;
  margin: 0 auto;
`;

const H2 = styled.h2`
  margin: 0;
  font-size: 26px;
  letter-spacing: -0.01em;
  @media (min-width: 900px) { font-size: 32px; }
`;

const Sub = styled.p`
  margin: 8px 0 0;
  color: ${t.muted};
  font-size: 15px;
  line-height: 1.6;
`;

const Facts = styled.dl`
  margin: 20px 0 0;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 10px;
  @media (min-width: 760px) { grid-template-columns: repeat(4, 1fr); }
`;

const Fact = styled.div`
  border: 1px solid ${t.border};
  border-radius: 16px;
  background: ${t.panel};
  padding: 14px;
  dt {
    font-family: ${MONO};
    font-size: 11px;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: ${t.muted};
  }
  dd {
    margin: 6px 0 0;
    font-size: 16px;
    font-weight: 800;
    line-height: 1.35;
  }
`;

const Grid = styled.div`
  margin-top: 20px;
  display: grid;
  gap: 12px;
  @media (min-width: 760px) { grid-template-columns: repeat(${(p) => p.$cols || 3}, 1fr); }
`;

const Card = styled.div`
  border: 1px solid ${t.border};
  border-radius: 18px;
  background: ${t.panel};
  padding: 18px;
  h3 { margin: 0; font-size: 18px; }
  p { margin: 8px 0 0; color: ${t.muted}; font-size: 15px; line-height: 1.6; }
`;

const List = styled.ul`
  margin: 16px 0 0;
  padding: 0;
  list-style: none;
  display: grid;
  gap: 10px;
  li {
    position: relative;
    padding-left: 26px;
    font-size: 15px;
    line-height: 1.6;
  }
  li::before {
    content: "✓";
    position: absolute;
    left: 0;
    top: 0;
    font-weight: 900;
    color: ${t.accent};
  }
`;

const Steps = styled.ol`
  margin: 16px 0 0;
  padding: 0;
  list-style: none;
  counter-reset: paso;
  display: grid;
  gap: 12px;
  li {
    counter-increment: paso;
    position: relative;
    padding: 14px 14px 14px 56px;
    border: 1px solid ${t.border};
    border-radius: 16px;
    background: ${t.panel};
    font-size: 15px;
    line-height: 1.6;
  }
  li::before {
    content: counter(paso);
    position: absolute;
    left: 14px;
    top: 12px;
    width: 30px;
    height: 30px;
    border-radius: 50%;
    display: grid;
    place-items: center;
    font-weight: 900;
    color: #fff;
    background: ${t.accent};
  }
`;

const Faq = styled.details`
  border-bottom: 1px solid ${t.border};
  summary {
    cursor: pointer;
    list-style: none;
    padding: 16px 0;
    min-height: 44px;
    font-weight: 800;
    font-size: 16px;
    display: flex;
    justify-content: space-between;
    gap: 12px;
  }
  summary::-webkit-details-marker { display: none; }
  summary::after { content: "+"; color: ${t.accent}; font-weight: 900; }
  &[open] summary::after { content: "–"; }
  p { margin: 0 0 16px; color: ${t.muted}; font-size: 15px; line-height: 1.6; }
`;

const Final = styled.div`
  text-align: center;
  border-radius: 24px;
  padding: 36px 18px;
  color: #fff;
  background: linear-gradient(160deg, #3a2a1e, #1d1712);
`;

const Footer = styled.footer`
  padding: 30px 16px 44px;
  text-align: center;
  font-family: ${MONO};
  font-size: 12px;
  color: ${t.muted};
`;

const Muted = styled.p`
  margin: 14px 0 0;
  font-size: 14px;
  color: ${t.muted};
`;

export default function Guiadas({ lang = "es" }) {
  const c = GUIADAS[lang];
  const wa = whatsappUrl(c.whatsappMensaje);

  return (
    <>
      <Seo
        title={c.seo.title}
        description={c.seo.description}
        keywords={c.seo.keywords}
        path={c.seo.path}
        locale={c.seo.locale}
        alternates={{ es: GUIADAS.es.seo.path, en: GUIADAS.en.seo.path }}
        // Con datos por llenar no debe salir en Google.
        noindex={!GUIADAS.publicada}
      />
      <LocalBusinessJsonLd description={c.seo.description} />
      <Head>
        <link rel="preload" as="image" href={heroMovil} media="(max-width: 600px)" fetchpriority="high" />
        <link rel="preload" as="image" href={heroEscritorio} media="(min-width: 601px)" fetchpriority="high" />
      </Head>
      <GlobalStyle />

      <Hero>
        <Top>
          <TopLink href={lang === "es" ? "/" : "/en"}>{c.nav.back}</TopLink>
          <TopLink href={c.nav.lang.href} hrefLang={c.nav.lang.hrefLang} lang={c.nav.lang.hrefLang} title={c.nav.lang.title}>
            {c.nav.lang.label}
          </TopLink>
        </Top>
        <HeroInner>
          <Kicker $light>{c.hero.kicker}</Kicker>
          <H1>{c.hero.title}</H1>
          <HeroSub>{c.hero.sub}</HeroSub>
          <Btn href={wa} target="_blank" rel="noopener noreferrer" data-toque="whatsapp_guiadas">
            {c.hero.cta}
          </Btn>
          <Note $light>{c.hero.note}</Note>
        </HeroInner>
      </Hero>

      <main>
        <Section>
          <Inner>
            <H2>{c.datos.title}</H2>
            <Facts>
              {c.datos.items.map((d) => (
                <Fact key={d.label}>
                  <dt>{d.label}</dt>
                  <dd>{rich(d.value)}</dd>
                </Fact>
              ))}
            </Facts>
          </Inner>
        </Section>

        <Section>
          <Inner>
            <H2>{c.incluye.title}</H2>
            <List>
              {c.incluye.items.map((s) => (
                <li key={s}>{rich(s)}</li>
              ))}
            </List>
            <Muted>{rich(c.incluye.noIncluye)}</Muted>
          </Inner>
        </Section>

        <Section>
          <Inner>
            <H2>{c.lugares.title}</H2>
            <Sub>{rich(c.lugares.kicker)}</Sub>
            <Grid $cols={c.lugares.items.length}>
              {c.lugares.items.map((l) => (
                <Card key={l.name}>
                  <h3>{rich(l.name)}</h3>
                  <p>{rich(l.desc)}</p>
                </Card>
              ))}
            </Grid>
          </Inner>
        </Section>

        <Section>
          <Inner>
            <H2>{c.paraQuien.title}</H2>
            <Grid $cols={c.paraQuien.items.length}>
              {c.paraQuien.items.map((p) => (
                <Card key={p.name}>
                  <h3>{p.name}</h3>
                  <p>{rich(p.desc)}</p>
                </Card>
              ))}
            </Grid>
          </Inner>
        </Section>

        <Section>
          <Inner>
            <Grid $cols={2}>
              <div>
                <H2>{c.llevar.title}</H2>
                <List>
                  {c.llevar.items.map((s) => (
                    <li key={s}>{rich(s)}</li>
                  ))}
                </List>
              </div>
              <div>
                <H2>{c.reservar.title}</H2>
                <Steps>
                  {c.reservar.steps.map((s) => (
                    <li key={s}>{rich(s)}</li>
                  ))}
                </Steps>
              </div>
            </Grid>
          </Inner>
        </Section>

        <Section>
          <Inner>
            <H2>{c.faq.title}</H2>
            <div style={{ marginTop: 8 }}>
              {c.faq.items.map((f) => (
                <Faq key={f.q}>
                  <summary>{f.q}</summary>
                  <p>{rich(f.a)}</p>
                </Faq>
              ))}
            </div>
          </Inner>
        </Section>

        <Section>
          <Inner>
            <Final>
              <H2>{c.final.title}</H2>
              <Note $light style={{ fontSize: 15 }}>{c.final.sub}</Note>
              <Btn href={wa} target="_blank" rel="noopener noreferrer" data-toque="whatsapp_guiadas_final">
                {c.final.cta}
              </Btn>
            </Final>
          </Inner>
        </Section>
      </main>

      <Footer>
        © {new Date().getFullYear()} {c.footer}
      </Footer>
    </>
  );
}
