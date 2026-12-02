# AG Night Run — site e plataforma

Site da AG Night Run, corrida de rua noturna de Antônio Gonçalves-BA: 3ª edição, lista de espera, fotos (2026, 2025 e treinões), resultados e contato.

Site estático (HTML, CSS e JavaScript, sem etapa de build), publicado pela Cloudflare Pages a cada atualização neste repositório.

## Onde mexer

- `assets/site.js`, no topo (`CFG`): número do WhatsApp que recebe as mensagens e a data da prova (`dataProva`, liga a contagem regressiva).
- `assets/site.js` (`FOTOS`): lista das fotos da galeria, com legenda, crédito e álbum (`2026`, `2025` ou `treinos`).
- `assets/img/fotos/`: cada foto tem duas versões, `-p` (miniatura) e `-g` (ampliada).
- `index.html`: textos das páginas (Início, Prova 2027, Resultados, Fotos, Área do Atleta e Contato).

## Publicação

Cloudflare Pages, sem comando de build e com a pasta raiz (`/`) como saída. O domínio é agnightrun.com.br.
