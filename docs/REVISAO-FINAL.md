# Revisão antes da apresentação — 10/12/2026

A branch principal do repositório é `master`; não existe uma branch `main`.

## Correção encontrada na revisão

O acesso aos recordes usava `localStorage` diretamente. Quando o navegador bloqueava esse recurso, iniciar ou finalizar uma partida podia lançar uma exceção. A leitura agora utiliza zero como padrão e a gravação preserva os recordes da sessão em memória quando a persistência falha.

A falha foi reproduzida por um teste antes da correção. Foram adicionados dois cenários de regressão para leitura/gravação bloqueadas e um fluxo no Chromium que bloqueia completamente o acesso ao armazenamento, inicia a partida, provoca a derrota e reinicia.

## Verificações concluídas

- `npm test`: 35 cenários aprovados.
- `npm run build`: tipos e empacotamento aprovados.
- Interface no Chromium: 320×568, 568×320, 640×400, 768×1024, 1024×768, 1366×768 e 1920×1080.
- Persistência de configurações, pausa/retomada, reinício, retorno ao menu, derrota, tela cheia, onda 1 normal e chefe real na onda 15.
- HUD com medidor de onda, sem barra global do chefe ou bloco lateral de estatísticas; textos do jogo em inglês e menus sem frases decorativas.
- Relatório do navegador em [evidencias/interface.json](evidencias/interface.json), sem erros de página.
- Apresentação: oito slides, quatro elementos de vídeo, arquivos de mídia presentes e JavaScript válido. Os três vídeos são decodificáveis e usam gravações reais.
- Soma da estimativa revisada: 6h30 + 7h30 + 8h30 = 22h30. Cada mudança inclui 4h30 de planejamento. A apresentação identifica os valores como estimativas, não horas medidas.

Os testes cobrem as configurações descritas. Não comprovam balanceamento de partidas longas ou compatibilidade com todos os navegadores e dispositivos.
