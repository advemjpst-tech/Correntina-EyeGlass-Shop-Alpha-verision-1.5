# Ótica Correntina

Vitrine estática em HTML, CSS e JavaScript, com categorias, guia de estilos e informação para visitar a loja. Os desenhos mostram possibilidades de formato e os botões abrem mensagens de WhatsApp relacionadas ao que a pessoa explorou.

## Abrir e testar

Abra `index.html` no Chrome, Edge ou Firefox. Teste o menu, o filtro de estilos, a expansão das unidades e o FAQ. Com internet o navegador pode carregar Fraunces e Manrope do Google Fonts. A cópia local usa fontes de sistema quando as fontes web estiverem indisponíveis. WhatsApp, Google Maps e Instagram precisam de internet.

A abertura volta a aparecer ao carregar a página com movimento habilitado. Nenhum estado é gravado no navegador. As categorias, os estilos e os dados da visita permanecem acessíveis sem JavaScript.

## Manter a vitrine

- **Fotografia:** substitua as sentinelas WebP pelos arquivos reais em `assets/img/`, com os mesmos nomes. [Lista de fotos e proporções](FOTOS_NECESSARIAS.md).
- **Identidade:** os tokens e componentes estão em `assets/css/styles.css`. Hero e navegação usam `hero.css`, categorias e guias usam `catalog.css`, e a rede de lojas, FAQ e rodapé usam `visit.css`. [Direção visual](docs/DESIGN_DIRECTION.md).
- **Dados:** atualize os dados visíveis de visita e o JSON-LD `Optician` quando houver confirmação da empresa. Mantenha o telefone de contato e mensagens de WhatsApp coerentes nos links e no filtro.
- **Publicação:** esta revisão local mantém `noindex, nofollow`. Preserve a origem verificada e trate a publicação como uma etapa separada.

[Pesquisa](docs/pesquisa-design.md) · [Diagnóstico inicial](docs/diagnostico.md) · [Verificação final](docs/qa-design.md)
