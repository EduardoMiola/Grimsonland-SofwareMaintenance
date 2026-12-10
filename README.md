# Grimsonland

Jogo 2D de sobrevivência. Projeto original: [Grimsonland](https://grimsonland.vercel.app/).

## Instalar e executar

Use Node.js 22 LTS (veja `.nvmrc`). Esta revisão foi verificada com Node.js 24; a automação de navegador requer Node.js 18 ou superior. As definições de tipos do Node permanecem na versão 14 para compatibilidade com o TypeScript legado. Para instalar as dependências:

```bash
npm install --legacy-peer-deps
```

Em seguida, dentro da pasta do projeto:

```bash
npm test           # executa os cenários automatizados
npm run build      # verifica os tipos e gera o jogo em dist/
npm run servir     # abre um servidor local na porta 3188
```

Acesse <http://127.0.0.1:3188/>. Para parar o servidor, pressione Ctrl+C no terminal. O build copia o Phaser instalado para `dist/assets/vendor/`; o navegador não depende de CDN para iniciar o jogo.

## Pausa e ondas

Durante a partida, pressione **P** ou **Esc** para pausar e retomar. O menu também oferece retomada, reinício, retorno ao menu inicial e áudio ligado/desligado. A pausa interrompe a atualização da partida e suspende o áudio; retomar mantém o progresso. Reiniciar começa uma partida nova.

As 12 primeiras metas de ondas continuam iguais às do jogo original. A partir da onda 13, a meta aumenta em 1.000 por onda, até o teto de 25.000. No máximo 100 inimigos ou portais podem estar ativos ao mesmo tempo. Em cada quinta onda, o primeiro inimigo é um chefe e conta para a meta da onda. Os números estão em `WAVE_SETTINGS` em `src/configs/rules/logic.ts`; são escolhas iniciais de balanceamento e podem ser ajustados depois de jogar e avaliar.

O novo build substitui o comando Yoshi anterior, que procurava uma pasta `app` ausente. Ele primeiro verifica os tipos com `tsc --noEmit` e depois gera o jogo com webpack. As definições do Node estão fixadas na versão 14 para manter compatibilidade com o TypeScript do projeto. O comando `npm start` antigo também continua usando Yoshi; para abrir esta versão, use os comandos acima.

## Como entender os testes

Leia primeiro [tests/GUIA.md](tests/GUIA.md). Cada teste tem um nome em português e costuma seguir três passos: preparar um cenário, executar uma regra do jogo e conferir o resultado. Os arquivos estão separados por assunto:

- `tests/collisions.test.cjs`: colisões e movimentação na grade.
- `tests/pausa.test.cjs`: pausa, retomada, áudio, reinício e retorno ao menu.
- `tests/ondas.test.cjs`: criação de monstros, troca e limites das ondas.
- `tests/dano-e-feiticos.test.cjs`: dano, projétil, explosão, seleção e disparo de fireball.
- `tests/pontuacao.test.cjs`: morte de monstro, pontuação e experiência.
- `tests/recordes.test.cjs`: leitura e gravação de recordes.
- `tests/apoio.cjs`: carrega TypeScript e simula partes do Phaser para rodar sem navegador.

Os testes usam as regras do projeto, mas simulam os recursos externos necessários, como Phaser, camadas e armazenamento. Não verificam gráficos, física real, áudio, a trajetória visual dos projéteis nem todas as situações do jogo.


## Interface responsiva e configurações

Os menus de início, pausa, configurações e fim de partida usam layout responsivo, com quebra de texto, foco visível e rolagem em janelas baixas. A área de jogo mantém a resolução lógica 1024 × 768 e escala proporcionalmente para caber na janela. Teclado e mouse continuam necessários; não foram adicionados controles de toque.

Em **SETTINGS**, ajuste o volume geral, o volume da música, os detalhes visuais (completos ou reduzidos, sem névoa) e ative a tela cheia. Volumes e detalhes são salvos neste navegador. Tela cheia depende de permissão/interação do navegador e não é persistida. Se o armazenamento estiver bloqueado, as preferências funcionam durante a sessão e o menu informa que não foi possível salvá-las.

O HUD mantém apenas o medidor da onda, com o número de inimigos derrotados em relação à meta e o anúncio de nova onda. A barra global de vida do chefe e o bloco de score, tempo, nível, experiência e recordes foram ocultados. Os cálculos de progresso e recordes continuam ativos; a pontuação aparece ao fim da partida. O renderer de texto também foi corrigido para não aplicar duas vezes a posição do objeto.

## Demonstração de ondas e chefe

Abra <http://127.0.0.1:3188/?demo=1>. O menu oferece as ondas **1, 12, 13, 14 e 15**. Escolha a onda e inicie a partida; a onda 15 gera o chefe periódico pelas regras reais. A demonstração é identificada no HUD. Reiniciar mantém a onda selecionada. Sem `?demo=1`, a partida começa normalmente na onda 1.

O modo altera somente a onda inicial. Metas, dano, vida, pontuação e criação dos inimigos continuam usando o código real; não há invulnerabilidade ou mortes artificiais.

## Entrega 5: esforço, dificuldades e documentação

A [documentação da Entrega 5](docs/ENTREGA-5.md) contém as três mudanças previstas, as estimativas de **12 h + 16 h + 20 h = 48 h**, a coluna de horas reais marcada **sem registro**, dificuldades técnicas concretas e a metodologia da comparação original/atualizado. As melhorias de interface desta revisão são descritas separadamente das estimativas históricas.

As [evidências da interface](docs/evidencias/interface.json) registram as sete janelas verificadas e os fluxos exercitados no navegador.

## Verificação da interface e gravação real

Com o jogo servido e Chromium disponível:

```bash
npm test
npm run build
npm run servir
# Em outro terminal:
CHROMIUM_PATH=/usr/bin/chromium npm run test:interface
```

O teste de navegador utiliza `playwright-core`. Ajuste `CHROMIUM_PATH` para o executável local; esse pacote não instala Chromium automaticamente. Ele verifica os menus em sete tamanhos, a persistência, a pausa, o chefe, o reinício, o retorno ao menu e a derrota. As imagens e o relatório são salvos em `/tmp/grimsonland-evidence` ou em `EVIDENCE_DIR`.

`scripts/gravar-demo.cjs` grava a tela real do Chromium. Requer também FFmpeg disponibilizado para o Playwright (por exemplo, `npx playwright-core install ffmpeg`) e uma cópia original servida na porta 3189. `GAME_URL`, `ORIGINAL_URL` e `EVIDENCE_DIR` podem alterar os endereços e a pasta de saída. As gravações não contêm áudio. A demonstração da onda 15 é identificada como início direto, não como progressão concluída.

A interface do jogo está em inglês. Os botões e seletores reutilizam o sprite original `buttons.png`; os painéis usam a moldura original `borders.png` e a textura original de terreno e os indicadores mantêm a paleta de dourado, cinza e vermelho do jogo.

Os menus exibem somente títulos, controles e informações úteis: foram removidas as frases decorativas do início, da pausa e das configurações.
