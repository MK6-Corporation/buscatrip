# LP La Torre Resort — Busca Resorts & Viagens

Site estático: envie a pasta inteira para a hospedagem.

## Antes de publicar
1. `config.js`: link do quiz, IDs (GA4, Google Ads, Meta Pixel), contatos e dados comerciais. Sem o link do quiz, os botões só rolam até o bloco final.
2. `privacidade.html`: revisar a minuta e completar os colchetes.
3. Fotos: vêm direto do site oficial resortlatorre.com.br. Confirmar autorização comercial; depois copiar os arquivos para uma pasta local e comprimir (os links do resort podem mudar).
4. Confirmar com o resort: 6 piscinas, 5 restaurantes, 7 bares (informados no site oficial).
5. Logo da agência: o topo usa o nome em texto.

## Medição
- Eventos de clique: `clique_quiz` (GA4) e `CliqueQuiz` (Meta), com a posição do botão.
- UTMs, gclid e fbclid são repassados ao quiz.
- Quiz concluído e reserva fechada precisam ser medidos na plataforma do quiz / CRM.

## Versão futurista
- Validar com o resort também a metragem e a capacidade de cada acomodação (copiadas do site oficial).
- Fotos servidas pelo redimensionador do site do resort (`/_next/image`): salvar cópias próprias antes de anunciar.
