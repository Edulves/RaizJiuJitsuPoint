import { useState } from 'react'
import Logo from './components/Logo.jsx'
import equipe from './assets/equipe.jpg'
import { CONTATO, MAPS_LINK, MAPS_EMBED, DIAS, GRADE, TURMAS } from './data.js'

const ANO = new Date().getFullYear()

const BENEFICIOS = [
  { icon: '💪', titulo: 'Corpo forte', texto: 'Força, flexibilidade e condicionamento sem perceber que está treinando.' },
  { icon: '🧠', titulo: 'Mente tranquila', texto: 'Menos estresse, mais foco. O tatame é o melhor lugar pra desligar.' },
  { icon: '🛡️', titulo: 'Defesa pessoal', texto: 'Técnica que funciona e que te dá segurança no dia a dia.' },
  { icon: '🤝', titulo: 'Disciplina e respeito', texto: 'Valores que a criançada (e os adultos) levam pra vida inteira.' },
]

function Nav() {
  const [aberto, setAberto] = useState(false)
  const links = [
    ['#sobre', 'O CT'],
    ['#porque', 'Por que treinar'],
    ['#horarios', 'Horários'],
    ['#local', 'Onde estamos'],
  ]
  return (
    <header className="nav">
      <a href="#topo" className="nav-brand">
        <Logo size={44} />
        <span>
          Raiz <b>Jiu-Jitsu</b>
          <small>CT Point</small>
        </span>
      </a>
      <button className="nav-toggle" onClick={() => setAberto(!aberto)} aria-label="Menu">
        {aberto ? '✕' : '☰'}
      </button>
      <nav className={aberto ? 'open' : ''} onClick={() => setAberto(false)}>
        {links.map(([href, label]) => (
          <a key={href} href={href}>{label}</a>
        ))}
        <a href={CONTATO.whatsapp} target="_blank" rel="noreferrer" className="btn btn-sm">
          Aula experimental
        </a>
      </nav>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero" id="topo">
      <div className="hero-text">
        <span className="tag">🥋 Camaçari · BA</span>
        <h1>
          Aqui todo mundo
          <br />
          <span className="red">cria raiz.</span>
        </h1>
        <p>
          O <strong>CT Raiz Jiu-Jitsu Point</strong> é um tatame de portas abertas: pra criança que quer se
          divertir, pro adolescente que busca foco e pro adulto que nunca treinou. Chega como você é —
          a gente cuida do resto.
        </p>
        <div className="hero-ctas">
          <a href={CONTATO.whatsapp} target="_blank" rel="noreferrer" className="btn">
            Agendar aula experimental
          </a>
          <a href="#horarios" className="btn btn-ghost">Ver horários</a>
        </div>
      </div>
      <figure className="hero-photo">
        <img src={equipe} alt="Alunos e professores do CT Raiz Jiu-Jitsu Point reunidos no tatame" />
        <figcaption>
          <span>Família Raiz</span> 🤙
        </figcaption>
        <div className="sticker">OSS!</div>
      </figure>
    </section>
  )
}

function Sobre() {
  return (
    <section className="sobre" id="sobre">
      <div className="sobre-badge">
        <Logo size={150} className="spin-rays" />
      </div>
      <div>
        <span className="eyebrow">O CT</span>
        <h2>Um tatame que parece casa.</h2>
        <p>
          Sob o comando do <strong>professor Roger</strong>, o CT Point nasceu pra levar o jiu-jitsu pra
          perto da comunidade do Verde Horizonte. Aqui faixa branca e faixa preta treinam lado a lado,
          ninguém fica pra trás e cada conquista é comemorada junto.
        </p>
        <ul className="chips">
          <li>Turmas kids e infantojuvenil</li>
          <li>Turma para iniciantes</li>
          <li>Ambiente familiar</li>
          <li>Aula experimental</li>
        </ul>
      </div>
    </section>
  )
}

function PorQue() {
  return (
    <section className="porque" id="porque">
      <span className="eyebrow light">Por que treinar</span>
      <h2>O jiu-jitsu muda a vida de dentro pra fora.</h2>
      <div className="cards">
        {BENEFICIOS.map((b) => (
          <article key={b.titulo} className="card">
            <span className="card-icon">{b.icon}</span>
            <h3>{b.titulo}</h3>
            <p>{b.texto}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

function Horarios() {
  const [dia, setDia] = useState(0)
  const doDia = GRADE.filter((g) => g.aulas[dia])

  return (
    <section className="horarios" id="horarios">
      <span className="eyebrow">Horários</span>
      <h2>Escolha sua turma.</h2>

      <div className="legenda">
        {Object.entries(TURMAS).map(([nome, t]) => (
          <div key={nome} className={`legenda-item t-${t.cor}`}>
            <span className="legenda-emoji">{t.emoji}</span>
            <div>
              <strong>{nome}</strong>
              <small>{t.desc}</small>
            </div>
          </div>
        ))}
      </div>

      {/* Tabela (desktop) */}
      <div className="grade">
        <div className="grade-head" />
        {DIAS.map((d) => (
          <div key={d} className="grade-head">{d}</div>
        ))}
        {GRADE.map((linha) => (
          <Linha key={linha.hora} linha={linha} />
        ))}
      </div>

      {/* Abas por dia (mobile) */}
      <div className="dias-mobile">
        <div className="dias-tabs">
          {DIAS.map((d, i) => (
            <button key={d} className={i === dia ? 'ativo' : ''} onClick={() => setDia(i)}>
              {d.slice(0, 3)}
            </button>
          ))}
        </div>
        {doDia.length ? (
          <ul className="dia-lista">
            {doDia.map((g) => (
              <li key={g.hora} className={`t-${TURMAS[g.aulas[dia]].cor}`}>
                <time>{g.hora}</time>
                <span>{TURMAS[g.aulas[dia]].emoji} Turma {g.aulas[dia]}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="dia-vazio">Sem aulas nesse dia — dia de descansar 😴</p>
        )}
      </div>
    </section>
  )
}

function Linha({ linha }) {
  return (
    <>
      <div className="grade-hora">{linha.hora}</div>
      {linha.aulas.map((a, i) =>
        a ? (
          <div key={i} className={`grade-aula t-${TURMAS[a].cor}`}>{a}</div>
        ) : (
          <div key={i} className="grade-vazio" />
        ),
      )}
    </>
  )
}

function Local() {
  return (
    <section className="local" id="local">
      <div className="local-info">
        <span className="eyebrow">Onde estamos</span>
        <h2>Bora pro tatame?</h2>
        <p className="endereco">📍 {CONTATO.endereco}</p>
        <div className="contatos">
          <a href={CONTATO.whatsapp} target="_blank" rel="noreferrer" className="contato">
            <span className="contato-ico wa">
              <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.1 5.1 0 0 0 1.1 2.7 11.7 11.7 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.3 2.2 2.2 0 0 0 .2-1.3c-.1-.1-.3-.2-.6-.3Z"/></svg>
            </span>
            <span>
              <small>Prof. {CONTATO.professor} · WhatsApp</small>
              {CONTATO.telefone}
            </span>
          </a>
          <a href={CONTATO.instagram} target="_blank" rel="noreferrer" className="contato">
            <span className="contato-ico ig">
              <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>
            </span>
            <span>
              <small>Instagram</small>
              {CONTATO.instagramUser}
            </span>
          </a>
        </div>
        <a href={MAPS_LINK} target="_blank" rel="noreferrer" className="btn">
          Abrir no Google Maps
        </a>
      </div>
      <div className="mapa">
        <iframe
          title="Mapa do CT Raiz Jiu-Jitsu Point"
          src={MAPS_EMBED}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-cta">
        <h2>
          Vem fazer uma aula experimental. <span className="red">Oss!</span>
        </h2>
        <a href={CONTATO.whatsapp} target="_blank" rel="noreferrer" className="btn btn-light">
          Chamar o prof. Roger
        </a>
      </div>
      <div className="footer-bottom">
        <Logo size={36} />
        <span>© {ANO} CT Raiz Jiu-Jitsu Point · Camaçari-BA</span>
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Sobre />
        <PorQue />
        <Horarios />
        <Local />
      </main>
      <Footer />
      <a href={CONTATO.whatsapp} target="_blank" rel="noreferrer" className="fab" aria-label="Falar no WhatsApp">
        💬
      </a>
    </>
  )
}
