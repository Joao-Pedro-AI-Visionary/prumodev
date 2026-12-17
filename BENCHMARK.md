# Benchmark visual — PRUMO Dev (rodada motion)

Objetivo: tirar a cara de "template gerado por IA" (fundo azul-marinho, cards parados, tudo igual) e vender com os olhos, usando referências premiadas e a identidade que já existe nos produtos do João.

## Referências estudadas

| Referência | O que ela faz de melhor | O que foi aproveitado aqui | Onde |
|---|---|---|---|
| Jesper Landberg (Awwwards SOTD) — cards em fita curvada | Projetos viram um objeto em movimento, não uma grade morta | Vitrine em movimento contínuo com as capas | `#vitrine` |
| Mat Voyce (kinetic typography) | Tipografia que se move e vira a marca | Headline do hero com revelação por linhas + marquee tipográfico | Hero e `.marquee` |
| Bruno Simon (portfólio dirigível) | O próprio site é a demonstração do que a pessoa constrói | Hero vivo com cards flutuantes dos produtos reais (parallax no mouse) | Hero |
| Brittany Chiang v4 | Polimento sem truque: hover preciso, foco, microinterações | Tilt contido nos cards, shine que segue o mouse, foco amarelo visível | Cards e botões |
| Dribbble refs do próprio Horizon (bento dark, news dashboard) | Bento grid escuro, número grande como herói do tile | Grade bento, score/números grandes, superfícies `#141414` | Projetos e números |
| VibeShield (produto do João) | Gradiente vermelho de alerta, nota F gigante | Vermelho/laranja só para energia e destaque de produto | PRUMO e selos |

Fontes: busca Awwwards (motion/animation), guia de portfólios animados 2026 e `docs/DESIGN.md`/README dos repos `horizon-web` e `vibeshield-web`.

## Paleta nova (sai o azul-marinho genérico)

Tirada da identidade JpDev documentada no `horizon-web` e do VibeShield — não é paleta inventada:

| Token | Hex | Origem |
|---|---|---|
| `--bg` | `#0B0B0B` | Fundo oficial JpDev (Horizon) |
| `--panel` / `--panel2` | `#141414` / `#1C1C1C` | Superfícies oficiais JpDev |
| `--yellow` | `#FFD400` | CTA/nota/marca JpDev |
| `--orange` | `#FF7A00` | Alertas/badges JpDev + VibeShield |
| `--red` | `#FF3D5A` | Gradiente Security Score do VibeShield |
| `--sage` | `#E8EEE6` | Papel do Radar (Horizon) para respiros claros |
| `--muted` | `#A3A3A3` | Texto secundário Horizon (7,3:1 sobre `#141414`) |

Tipografia: Space Grotesk (display), Inter (texto) e JetBrains Mono (rótulos/dados) — a mesma família self-hosted do Horizon, aqui via Google Fonts.

## Rodada Dribbble (o que eu vi lá, não chute)

Abri as buscas reais do Dribbble (`developer portfolio` e `bento grid`) e olhei os shots. Os que chamam atenção repetem:

| Padrão no Dribbble | Shot de referência (busca) | Aplicação aqui |
|---|---|---|
| Pessoa grande no hero, nome como pôster | "Alex Morgan — Full Stack Developer" (dark, foto à direita, stats) | Sua foto real do GitHub como retrato inclinado no hero, com sombra amarela dura |
| Colagem de painéis inclinados + tipo condensada gigante | "FULL STACK DEVELOPER" (Md Shakil) e colagem azul/branca (Rashedul Kabir) | `JPDEV` gigante vazado atrás do hero + PRUMO inclinado sobre a foto |
| Bento com tiles 2×2, 2×1, 1×1 e número grande | Bento grids (DAmazing, Outcrowd, rh.design) | Grade de projetos virou bento 4 colunas: 1º card ocupa 2×2, outros ocupam 2 colunas; selo numerado por card |
| Uma cor de destaque por tile, resto quieto | Bento escuro com tile azul/amarelo único | Cada projeto ganhou sua cor (`--acc`): Orchestrator amarelo, VibeShield vermelho, Radar verde, TraceWise ciano etc. |

## Referência escolhida pelo João (vale mais que as outras)

[Dialtone — Voice & Messaging Management Dashboard (Dribbble, Mahmudul Hasan Manik for Cloud 2 Voice)](https://dribbble.com/shots/27973218-Dialtone-Voice-Messaging-Management-Dashboard-UI-UX-Design): fundo cinza-lavanda claro, título grande e fino, cards brancos de canto bem redondo com gradiente pastel (rosa→lilás, pêssego, céu), número grande e fino, seta ↗ em círculo e botão preto. O site foi reskinado para esse padrão (V4), sem verde/amarelo e sem o slogan antigo — o headline agora é o nome do João.

## Motion (tudo com freio)

- Headline revelada por linhas, pêndulo de prumo balançando no hero, aurora de gradiente em deriva lenta.
- Marquee tipográfico infinito e vitrine de capas em movimento — com botão pausar e pausa no hover/foco.
- Cards com tilt pelo mouse, brilho que segue o ponteiro, imagem com zoom e revelação escalonada no scroll.
- Contadores animados, barra de progresso de leitura como "linha de prumo" e parallax leve nos cards flutuantes.
- `@media (prefers-reduced-motion: reduce)`: tudo isso desliga e o conteúdo fica no estado final legível. Sem biblioteca nova (Ponytail): CSS + JS puro.
