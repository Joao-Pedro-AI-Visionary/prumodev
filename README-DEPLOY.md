# PRUMO Dev — site do portfólio (prumodev.com)

Site estático + PWA. Sem build: é só publicar esta pasta.

## O que tem aqui

| Arquivo/pasta | Pra quê |
|---|---|
| `index.html` | Página principal: hero, PRUMO à venda, projetos, serviços, sobre e contato |
| `assets/img/` | Capas geradas por IA de cada projeto + imagem social (`og.jpg`) |
| `assets/icons/` | Ícone do app (192/512/maskable/Apple) gerado a partir da marca |
| `manifest.webmanifest` + `sw.js` | PWA instalável e offline — base pras lojas |
| `privacidade.html` / `termos.html` | Páginas exigidas pela Play Store e pela App Store |
| `.well-known/assetlinks.json` | Vínculo domínio ↔ app Android (preencher após gerar o app) |
| `robots.txt` / `sitemap.xml` | SEO |

## Publicar no prumodev.com

O domínio já aponta para `72.60.252.23`. Hoje esse servidor não responde na porta 443/80 a partir daqui, então falta publicar os arquivos nele (ou apontar o DNS pra outro host).

Escolha **uma** opção:

### Opção A — VPS/servidor atual (72.60.252.23)
1. Copie o conteúdo desta pasta para a raiz pública do servidor (ex.: `/var/www/prumodev.com/` ou `public_html`).
2. Garanta HTTPS (Let's Encrypt) — PWA e lojas exigem HTTPS.
3. Teste: `https://prumodev.com/` abre e `https://prumodev.com/manifest.webmanifest` retorna o JSON.

### Opção B — Vercel/Netlify/Cloudflare Pages (sem servidor)
1. Suba esta pasta para um repositório e importe no painel, ou arraste a pasta no deploy manual.
2. Em domínio personalizado, adicione `prumodev.com` e siga a instrução de DNS do painel (troca o `A`/`CNAME` atual).

## Virar aplicativo nas lojas

Este site já é um PWA instalável (manifest + service worker + ícones + HTTPS). Isso é a base para as duas lojas:

### Google Play (Android — TWA)
1. Gere o pacote com o [PWABuilder](https://www.pwabuilder.com/) (informe `https://prumodev.com`) ou com o Bubblewrap CLI: `bubblewrap init --manifest https://prumodev.com/manifest.webmanifest`.
2. Pegue o `package_name` e o SHA-256 da chave de assinatura e preencha `.well-known/assetlinks.json` (hoje está com valores de exemplo). Publique o arquivo e confira em `https://prumodev.com/.well-known/assetlinks.json`.
3. Suba o `.aab` gerado no Play Console. A política de privacidade pedida pela loja é `https://prumodev.com/privacidade.html`.

### App Store (iOS)
A Apple não aceita PWA puro direto: é preciso um contêiner nativo (ex.: PWABuilder iOS, Capacitor ou WKWebView simples) que abra `https://prumodev.com`, com conta Apple Developer. Reaproveite os mesmos ícones de `assets/icons/` e a mesma URL de privacidade.

## Antes de anunciar

- [ ] Confirmar preço e forma de pagamento do PRUMO e colocar no botão de compra (hoje ele abre e-mail).
- [ ] Adicionar WhatsApp/LinkedIn no contato, se quiser esses canais públicos.

## Notas desta rodada (fronts + skills)

- Capas atuais em `assets/img/` foram geradas a partir dos fronts reais capturados em `assets/fronts/` (demos ao vivo do TenantPay e do Career Vault, e páginas dos demais projetos). Os arquivos em `assets/fronts/` são a fonte de verdade para regenerar.
- Privacidade reescrita no padrão LGPD (Lei nº 13.709/2018, a partir do `goul4rt/lgpd-skills`): controlador, encarregado, bases legais, direitos do art. 18, ANPD e ECA Digital.
- Auditoria de segurança (metodologia multi-fase do `cloudflare/security-audit-skill` / `trailofbits/skills`): sem segredos no site, links externos com `noopener noreferrer`, service worker só com GET da mesma origem, e cabeçalhos em `_headers` (CSP, HSTS, anti-clickjacking). Se publicar fora de Netlify/Cloudflare, replique esses cabeçalhos no seu servidor (nginx/Apache).
- Design (Impeccable/Hallmark, Ponytail): variedade claro/escuro conforme o front de cada app, sem trocar o que já funcionava; nada de framework novo.
