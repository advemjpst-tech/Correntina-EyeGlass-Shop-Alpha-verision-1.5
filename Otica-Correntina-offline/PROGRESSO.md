# Progresso · Ótica Correntina

## 30/11/2026 · Inicialização

- Pasta inicial vazia. Git iniciado em `main`, com instruções de trabalho e continuidade versionadas. O site está aguardando o prompt mestre.
- O repositório privado `advemjpst-tech/otica-correntina` contém os arquivos iniciais em `main`. O conector GitHub gravou os arquivos após o Git local pedir autenticação. Use a branch remota como referência para novas sessões.
- O Codex desktop lista ambientes Cloud disponíveis. Ainda falta criar um ambiente dedicado, selecionar o novo repositório e verificar a execução e as skills disponíveis nele.
- TokenEconomizer disponível no Windows, com `toolprune=auto`, `loopguard=nudge`, `microskills=off` e `repomap=off`. A instalação e o estado local do plugin dependem do executor. O `AGENTS.md` leva as regras de economia ao GitHub.
- Próximo passo de desenvolvimento: receber o prompt mestre e registrar as decisões de escopo antes de editar o site.

## 30/11/2026 · Briefing mestre preparado

- `PROMPT_MESTRE.md` salvo em `main` com pesquisa consolidada, referências, direção visual, escopo estático, regras de economia de tokens, critérios de qualidade e fases de desenvolvimento.
- Próxima ação: executar a Etapa 1 do prompt mestre no ambiente Codex da Ótica Correntina. A execução Cloud e as skills disponíveis nele ainda devem ser verificadas na sessão.
- Nenhum código de site implementado nem deploy efetuado nesta atualização.

## 30/11/2026 · Etapa 1 implementada no Codex Cloud

- Página estática em HTML, CSS e JavaScript, com menu responsivo, hero editorial, duas categorias ilustrativas, vitrine inicial, loja principal, rodapé e links para WhatsApp, Instagram, telefone e Maps. Paleta provisória em vinho, off-white e dourado, com verde nas ações WhatsApp.
- Nenhum componente de template foi importado. A avaliação das bases e a origem das imagens geradas estão em `docs/ASSETS.md`. TokenEconomizer e Frontend Design não foram encontrados no Cloud. Foram usadas as skills de landing page e acessibilidade, com Playwright e Chromium já disponíveis.
- Playwright verificou 320, 390, 768, 1024 e 1440 px sem rolagem horizontal, menu por clique e teclado, fechamento com Escape, navegação sem JS, decodificação das imagens, carregamento dos arquivos e ausência de erros no console. Os destinos externos foram verificados por interceptação no navegador. O proxy bloqueou a abertura direta dos três serviços, e nenhuma mensagem foi enviada.
- Pendências de confirmação em `docs/PENDENCIAS_CLIENTE.md`. Próxima ação após autorização: ampliar a vitrine e o conteúdo da rede na Etapa 2.
- Para visualizar no Cloud, execute `python3 -m http.server 8765 --bind 127.0.0.1` na raiz do repositório e abra `http://127.0.0.1:8765/` no navegador do ambiente. Também é possível abrir `index.html` diretamente. Sem deploy.

## 30/11/2026 · Redesign da vitrine

- Página reorganizada com header fixo, hero editorial, produtos e categorias, apresentação, sete unidades, fluxo de atendimento e rodapé institucional. Os 15 links para WhatsApp têm mensagem pré-preenchida. SEO local inclui JSON-LD com endereço e horário, sem telefone.
- A logo original e as fotos reais não estavam no repositório. Coloque a logo em `assets/img/logo.png` e substitua os espaços reservados pelos arquivos `hero.webp`, `cat-feminino.webp`, `cat-masculino.webp`, `cat-unissex.webp`, `cat-sol.webp`, `fachada.webp` e `loja-interior.webp` em `assets/img/`. As imagens passam a aparecer sem edição do código. A fachada tem moldura própria na seção Sobre.
- Chromium/Playwright: 375 e 1280 px sem rolagem horizontal, menu por teclado, alvos de toque, âncoras, CTAs, arquivos locais e substituição dos espaços reservados. A única referência local pendente é a logo. O teste de fontes e dos destinos externos foi isolado da rede.
- Próximo passo: receber a logo e as fotos, e confirmar com a proprietária os telefones, endereços das demais unidades e marcas vendidas.

## 30/11/2026 · Abertura, localização e acabamento

- Refinamento sobre `etapa-1-vitrine`: logo transparente e favicon, paleta em vinho, fundo branco e off-white, primeiro acesso com abertura, navegação responsiva, categorias sem espaços vazios, área de consulta para o futuro catálogo e WhatsApp flutuante em todas as larguras. Não foram cadastrados produtos.
- A abertura dura cerca de 1,5 s. O mesmo elemento de imagem começa centralizado, desloca-se até as coordenadas do cabeçalho e revela a página enquanto o fundo desaparece. Usa transformações, opacidade, armazenamento da sessão para evitar repetição e liberação de segurança em 1,85 s. Com JavaScript desabilitado ou movimento reduzido, a página aparece diretamente.
- Playwright/Chromium: larguras de 320, 360, 375, 390, 393, 414, 430, 600, 768, 820, 1024, 1280, 1366, 1440, 1920 e 2560 px, além de configurações horizontais em 667, 844 e 1180 px. Testados centro e encaixe da logo, navegação por teclado, menu mobile, âncoras, WhatsApp, arquivo de logo, quebra de layout, navegação sem JS e falha lenta simulada de 2,3 s na logo. Não foram encontrados erros de aplicação ou arquivos locais quebrados. Firefox, WebKit e Lighthouse não estavam disponíveis.
- Corrigidos o transbordamento do quadro de localização em telas estreitas e a sobreposição do WhatsApp com o conteúdo. A incorporação consulta o endereço confirmado por texto; os testes locais interceptaram o Google Maps e WhatsApp porque o Cloud bloqueou a abertura direta desses serviços. A seção mantém o endereço e o link de rota.
- Faltam os JPEGs da marca como arquivos e as fotos reais da fachada, interior, vitrine e categorias. Os anexos visíveis serviram de referência para a adaptação; a paleta permanece provisória até receber a fachada. Próximo passo: receber os arquivos e validar as informações comerciais com a proprietária.

- O ChatGPT Sites confirmou a implantação privada em HTTPS em [Ótica Correntina — Prévia](https://otica-correntina-previa.activeagate12.chatgpt.site). O pacote parte de `etapa-1-vitrine` no commit `ba9664f` e é publicado na origem separada do Sites. O GitHub continua privado. A URL exige a conta proprietária, e novos commits precisam ser republicados no Sites conforme o README.
- Validação online: o provedor registrou a versão 1 como pronta. O navegador do Cloud retornou erro de túnel ao abrir o domínio, então o teste funcional em HTTPS permanece pendente no navegador autenticado do proprietário. Os testes em 19 configurações e as capturas foram realizados na cópia local.

## 30/11/2026 · Ajustes da abertura e vitrine demonstrativa

- A logo da abertura passou de um limite de 420 para 630 px, com proporção fluida para celulares. A logo no cabeçalho cresceu discretamente. O menu tem fonte maior, leva à localização confirmada em Correntina e amplia seus rótulos ao passar o mouse. Os botões têm expansão e resposta ao toque, com respeito ao movimento reduzido. O WhatsApp ganhou formato arredondado.
- O painel de produtos passou para rosa quente com texto vinho, tomando o vermelho da marca como referência. A vitrine abre por padrão, pode ser recolhida e apresenta duas imagens identificadas como modelos ilustrativos. O atendimento mantém a consulta de disponibilidade pelo WhatsApp.
- Chromium e Playwright passaram nas 19 configurações de tela, com verificação do tamanho inicial da logo, dos efeitos ao passar o mouse, da abertura e recolhimento da vitrine, das imagens e da navegação sem JavaScript. Os serviços externos foram isolados durante os testes locais.
- O ChatGPT Sites confirmou a versão 2 na mesma URL privada, com o conteúdo de `66020c0`. O pacote inclui as duas imagens ilustrativas e preserva o acesso restrito à conta proprietária.

## 30/11/2026 · Proteção da vitrine estática

- Confirmada a arquitetura estática, sem área administrativa, formulário de edição ou API de escrita. A política CSP do HTML permite scripts locais e restringe os recursos externos às fontes e ao mapa. A abertura foi movida para um arquivo JavaScript local para preservar a animação sem permitir scripts inline. Os links de contato e navegação permanecem disponíveis.
- No servidor local, `/admin` retornou 404, parâmetros de URL não alteraram o conteúdo e uma solicitação POST foi rejeitada. O Chromium confirmou o bloqueio de um script inline e o carregamento normal dos recursos permitidos.
- A regressão visual e de navegação passou em 19 configurações no Chromium, inclusive sem JavaScript. O ChatGPT Sites confirmou a versão 3 privada a partir de `260d950`. As verificações de rotas e métodos foram feitas no servidor local.
