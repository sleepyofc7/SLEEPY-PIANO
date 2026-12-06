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
                                       do seu site, ou uma cor: "#101030")
   ============================================================ */
SHEET({
  nome: "Unravel",                         // opcional (se omitir, usa o nome do arquivo)
  artista: "TK from Ling Tosite Sigure",   // opcional
  categorias: ["Anime", "Intermediário"],  // opcional, quantas quiser
  // transposicao: -2,                      // opcional (Sheets Imersivo)
  // fundo: "fundos/unravel.jpg",           // opcional (Sheets Imersivo)

  // Troque o texto abaixo pela partitura de verdade (este é só um modelo da sintaxe):
  partitura: `
[1a] 2 3 | [4s] 5 6 | [7d] 8 9
[ q w e r t y ] u i | (op) {as} d-f
[tu] [yi] [ol] | 0 [qe] w
`
});
