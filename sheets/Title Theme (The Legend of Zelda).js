/* ============================================================
   EXEMPLO DE SHEET  (copie este arquivo e renomeie)
   ------------------------------------------------------------
   • O NOME DO ARQUIVO é o nome da música: unravel.js  ->  "Unravel"
   • Tudo dentro de SHEET({ ... }) é opcional, menos a "partitura".
   • "categorias": coloque quantas quiser. As principais do site:
        Anime, Clássica, Jogos, Fácil, Intermediário, Especialista
     (qualquer outra categoria que você escrever também aparece sozinha)
   • "artista": o autor/banda, usado na busca por autor.
   • "partitura": a sheet no formato do Virtual Piano, entre crases (`).
   • "transposicao" e "fundo": OPCIONAIS, usados só quando a opção
     "Sheets Imersivo" estiver ligada nas configurações do site:
        transposicao: -2           -> muda a transposição ao abrir a música
        fundo: "fundos/unravel.jpg" -> troca o fundo (caminho de uma imagem
                                       do seu site, uma cor "#102030", ou um VÍDEO .mp4/.webm)
     cor: "#ff6ec7"             -> muda a cor das notas que voam
   ============================================================ */
SHEET({
  nome: "Title Theme (The Legend of Zelda)",                         // opcional (se omitir, usa o nome do arquivo)
  artista: "Koji Kondo",   // opcional
  categorias: ["Jogos", "Intermediário"],  // opcional, quantas quiser
  transposicao: 0,                      // opcional (Sheets Imersivo)
  cor: "#00920c",                       // opcional: cor das notas que voam (Sheets Imersivo)
  fundo: "fundos/Title Theme (The Legend of Zelda).jpg",           // opcional (Sheets Imersivo)

  // Troque o texto abaixo pela partitura de verdade (este é só um modelo da sintaxe):
  partitura: `
4 [q e y u]|||1 [w r y u]|||4 8 qeyu| |1 5 0ry[ud]|f|[z4] 8 qe[yL]l[uk]| |1 5 0[rj][yh]u|d f [z4] 8 qe[yL]l[uk]||l[k1] 5 0ryu|d f [z4] 8 qe[yL]l[uk]| |1 5 0[rj][yh]u|d f [z4] 8 qe[yL]l[uk]||x[k1] 5 0ryu| |[sqj] t [sif]|||[wda] y [ohd]|||[sqj] t [sif]| |[lh]|[wkd] y [ohd]| |y|[utp4] 8 [utq]| |8|[yr5] 9 [ywo]| |9|[soY%] ( [toYW]| |(|[yi^E] q [yoE]| |q|4 8 qeyu p d p [o1] 5 0ryu a f a [p4] 8 qeyu p d p [o1] 5 0ry[uod]|[pf]|[d4]jz8 qe[yL]l[uk]| |1 5 0[rj][yh]u|d f [d4]jz8 qe[yL]l[uk]||[lj][kf1] 5 0ryu|d f [d4]jz8 qe[yL]l[uk]| |1 5 0[rj][yh]u|d f [d4]jz8 qe[yL]l[uk]||[xj][kf1] 5 0ryu| |[tp4] 8 [utq]|8|q|[yr5] 9 [ywo]|9|w|[tp4] 8 [utq]|8|q|[yoa5] 9 [ywo]|9|w|[utqp84]|[ut]|[jf]|[sf]|[ywr95]|[yo]|[da]|[hd]|[soYW(%]|[toY]|[lh]|[shD]|[yqi^E]|[yo]|[gd]|[hd]|4 8 qeyu| |1 5 0ryu| |4 8 qeyu| |1 5 0ryu| |4 qeyu|||1 wryu|||4 qeyu|||1 wryuo
`
});
