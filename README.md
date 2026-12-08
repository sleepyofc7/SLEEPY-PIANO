<<<<<<< HEAD
PIANO QWERTY (v2.8) Piano virtual que roda direto no navegador e é tocado com o teclado do computador, no estilo Virtual Piano. É um site estático (HTML, CSS e JavaScript em um único arquivo): não precisa instalar nada e funciona no GitHub Pages. Tem visual pensado para gravar vídeos, partituras com modo treino, player de MIDI, biblioteca de músicas (Sheets), SoundFonts, metrônomo e muita personalização.
=======
PIANO QWERTY (v2.8)
Piano virtual que roda direto no navegador e é tocado com o teclado do computador, no estilo Virtual Piano.
É um site estático (HTML, CSS e JavaScript em um único arquivo): não precisa instalar nada e funciona no GitHub Pages.
Tem visual pensado para gravar vídeos, partituras com modo treino, player de MIDI, biblioteca de músicas (Sheets), SoundFonts, metrônomo e muita personalização.
>>>>>>> cb8241612651089e48477994fcd8fa6edab11735

COMO TOCAR

61 teclas (C2 a C7). As letras e números, da esquerda para a direita, tocam as notas naturais: 1 2 3 4 5 6 7 8 9 0 q w e r t y u i o p a s d f g h j k l z x c v b n m
Shift + tecla = sustenido (tecla preta).
Teclas que não têm sustenido (3 7 0 r u a f k x n) aceitam Shift segurado e tocam a nota natural, então em arranjos não precisa soltar o Shift toda hora.
Também dá para tocar com o mouse ou com toque na tela.
ESPAÇO = sustain. Segurar ativa; se "Sustain sempre ligado" (🦶) estiver marcado, segurar desativa.
Setas: ↑ ↓ mudam a transposição (-12 a +12) e ← → mudam o volume. Aparece um indicador circular na tela.
88 TECLAS (opcional, em ⚙ Personalizar > Teclado): liga as notas extras com Ctrl. Ctrl + A S D F G H J K L = notas graves (A0 a B1) Ctrl + Z X C V B M P = notas agudas (D7 a C8) Ctrl + Shift + a mesma tecla = sustenido O modo de 88 teclas também liga sozinho quando um MIDI usa notas fora das 61 teclas.
Atalhos: Tab = modo vídeo (esconde os painéis) | Esc = sai do modo vídeo | Enter = toca/pausa o MIDI | Backspace = recomeça o treino.
As teclas podem ser remapeadas em ⚙ > Teclado > Remapear teclas.
BARRA DE CIMA (passe o mouse para ver o nome)

🎹 nome e versão | 🎶 instrumento | 🔊 volume | ↕ transposição | 🦶 sustain sempre ligado (● acende quando ativo) 🥁 liga/desliga o metrônomo (▾ abre as opções) | ⚙ personalizar | 📚 Sheets | 🎼 partitura e treino | 🎬 modo vídeo

SOM

Instrumentos sintetizados (Piano Jazz, Brilhante, Elétrico, Sintetizador) e SoundFonts (.sf2) de piano real.
Pasta "soundfonts": coloque arquivos .sf2 nela. O site lista todos em ⚙ > Som > SoundFont. O arquivo 1_Giga_piano.sf2 é o padrão: baixa sozinho na primeira visita (com aviso de progresso) e depois fica guardado no navegador. Também dá para importar um .sf2 do seu computador. Arquivos acima de 100 MB o GitHub não aceita.
Reverberação: tipos (Apollo, Hera, Athena, Poseidon, Zeus, Artemis, Aphrodite), predefinições (Estúdio, Câmara, Concerto, Catedral, Paisagem onírica, Placa brilhante), quantidade, espaço, decaimento e pré-atraso.
Metrônomo: BPM de 20 a 300 (com botões - e +), tap tempo, compasso (2/4, 3/4, 4/4, 6/8), sons (clique, madeira, sino), volume e acento no 1º tempo.
Sons de clique nos botões: coloque um click.mp3 ao lado do index.html. Dá para mutar em ⚙ > Cliques.
SHEETS (📚) - BIBLIOTECA DE MÚSICAS

<<<<<<< HEAD
Busca por nome e, em campo separado, por autor. Não diferencia maiúsculas, minúsculas nem acentos (UNRAVEL = unravel = uNrAvEl).
Filtros por categoria: Anime, Clássica, Jogos, Fácil, Intermediário, Especialista (e qualquer outra que você criar). Cada música pode ter várias.
A lista só desenha o que está visível, então aguenta milhares de músicas sem travar.
Ao escolher uma música, ela abre na partitura (pergunta antes de substituir o que já estiver lá).
Sheets Imersivo (⚙ > Sheets): ao escolher a música, também muda o fundo, a transposição e a cor das notas se a sheet pedir (campos fundo, transposicao e cor).
=======
- Busca por nome e, em campo separado, por autor. Não diferencia maiúsculas, minúsculas nem acentos (UNRAVEL = unravel = uNrAvEl).
- Filtros por categoria: Anime, Clássica, Jogos, Fácil, Intermediário, Especialista (e qualquer outra que você criar). Cada música pode ter várias.
- A lista só desenha o que está visível, então aguenta milhares de músicas sem travar.
- Ao escolher uma música, ela abre na partitura (pergunta antes de substituir o que já estiver lá).
- Sheets Imersivo (⚙ > Sheets): ao escolher a música, também muda o fundo, a transposição e a cor das notas se a sheet pedir (campos fundo, transposicao e cor).
- 

>>>>>>> cb8241612651089e48477994fcd8fa6edab11735
PARTITURA E TREINO (🎼)

Cole a partitura no formato do Virtual Piano. A janela é flutuante: arraste pelo título, minimize (▁) ou feche (✕).

[abc] acorde: apertar todas as teclas juntas
{abc} também é acorde (igual a [abc])
[ a b c ] com espaços dentro: notas em sequência rápida, uma após a outra
(abc) arpejo: notas uma após a outra
espaço separa as notas | barra vertical = pausa/compasso | a-b = notas ligadas
Letra maiúscula e os símbolos ! @ # $ % ^ & * ( ) = Shift + a tecla (sustenido) Treino: a tecla esperada fica destacada em verde no piano (dá para desligar). Acertou = verde, errou = vermelho, e o treino continua. Acordes só são avaliados quando você aperta todas as teclas juntas; só conta erro se apertar uma tecla errada junto com elas. No fim aparecem a nota (0 a 10), os acertos e uma mensagem de motivação. O botão ⏮ (ou Backspace) volta ao começo. A linha seguinte da partitura aparece antes de você chegar ao fim da atual.
PLAYER DE MIDI

Abra um arquivo .mid em ⚙ > Reprodutor de MIDI: tocar/pausar, parar, velocidade e barra de progresso.
"Notas caem do céu": as notas descem até as teclas como num tutorial, com entrada antes de a música começar ("Espera inicial").
Lê o pedal de sustain do arquivo, e o volume varia com a força de cada nota (velocity).
Se o MIDI usar notas além das 61 teclas, liga as 88 teclas sozinho.
VISUAL (⚙ Personalizar)

<<<<<<< HEAD
Efeitos na linha das teclas: Linha Glow, Onda (chama), Linha de luz, Plasma elétrico, Névoa, Feixes de luz, Raios, Ondas de choque e Aurora. Cor, altura, intensidade e ondulação ajustáveis.
Notas que sobem: sólido, gradiente, neon, imagem do seu PC, vidro, contorno, laser, segmentado, cometa e elétrico. Cor, largura, velocidade, brilho e desvanecer.
Partículas (faíscas, estrelas, confete, bolhas, brasas, rastro de faíscas), efeito quando a nota some (e em que altura) e brilho no impacto.
Teclas do piano: arredondamento, tamanho das pretas, espaço, cores e barra no topo.
Aparência: temas do site (automático, escuro, claro, meia-noite, oceano, floresta, rosa, pôr do sol) e opção "Blur nos menus" (desligue em PCs fracos: os menus ficam semitransparentes e leves).
Fundo: padrão, cor sólida, IMAGEM ou VÍDEO do seu PC, com ESCURECER e DESFOCAR (funcionam também com vídeo). O vídeo roda sem som e pode pesar em computadores fracos.
🎬 Modo vídeo: esconde todos os painéis e deixa só o piano e as notas, ideal para gravar.
Os controles de arrastar mostram a porcentagem e têm botões - e + para ajuste fino.
=======
- Efeitos na linha das teclas: Linha Glow, Onda (chama), Linha de luz, Plasma elétrico, Névoa, Feixes de luz, Raios, Ondas de choque e Aurora. Cor, altura, intensidade e ondulação ajustáveis.
- Notas que sobem: sólido, gradiente, neon, imagem do seu PC, vidro, contorno, laser, segmentado, cometa e elétrico. Cor, largura, velocidade, brilho e desvanecer.
- Partículas (faíscas, estrelas, confete, bolhas, brasas, rastro de faíscas), efeito quando a nota some (e em que altura) e brilho no impacto.
- Teclas do piano: arredondamento, tamanho das pretas, espaço, cores e barra no topo.
- Aparência: temas do site (automático, escuro, claro, meia-noite, oceano, floresta, rosa, pôr do sol) e opção "Blur nos menus" (desligue em PCs fracos: os menus ficam semitransparentes e leves).
- Fundo: padrão, cor sólida, IMAGEM ou VÍDEO do seu PC, com ESCURECER e DESFOCAR (funcionam também com vídeo). O vídeo roda sem som e pode pesar em computadores fracos.
- 🎬 Modo vídeo: esconde todos os painéis e deixa só o piano e as notas, ideal para gravar.
- Os controles de arrastar mostram a porcentagem e têm botões - e + para ajuste fino.


>>>>>>> cb8241612651089e48477994fcd8fa6edab11735
CONFIGURAÇÕES

Tudo é salvo automaticamente no navegador.
Exportar config / Importar config: salva e carrega um arquivo .json com opções, teclas e imagens (o vídeo de fundo não vai junto).
"Limpar dados salvos" restaura tudo. Se o site der erro, aparece uma faixa vermelha com o motivo e o mesmo botão de limpar.
Modo seguro: abra o site com ?safe=1 no endereço para não baixar SoundFonts automaticamente.
Para trocar o nome mostrado do site, edite SITE_NAME no começo do script do index.html.

<<<<<<< HEAD
Créditos: feito por Sleepy - https://github.com/sleepyofc7 (projeto autoral, não copie nem plagie).
=======
Para trocar o nome mostrado do site, edite SITE_NAME no começo do script do index.html.

Créditos: feito por Sleepy - https://github.com/sleepyofc7 (projeto autoral, não copie nem plagie).

>>>>>>> cb8241612651089e48477994fcd8fa6edab11735