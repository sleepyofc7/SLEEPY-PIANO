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
  nome: "If I Am With You (Jujutsu Kaisen)",                         // opcional (se omitir, usa o nome do arquivo)
  artista: "Various",   // opcional
  categorias: ["Anime", "Intermediário"],  // opcional, quantas quiser
  transposicao: 0,                      // opcional (Sheets Imersivo)
  cor: "#ffffff",                       // opcional: cor das notas que voam (Sheets Imersivo)
  fundo: "fundos/If I Am With You (Jujutsu Kaisen).png",           // opcional (Sheets Imersivo)

  // Troque o texto abaixo pela partitura de verdade (este é só um modelo da sintaxe):
  partitura: `
i p a s a p
i p a s a p
i p a s a p
i p a s a p
u o a [sk] a o
u o a d a o
u o a [dk] a o
u o a f a o
y p s [hk] s p
y p s h s p
y p s [hk] s p
y p s h s p
t o f [kz] f o
t o f k f o
t o f [kz] f o
t o f l f o
[iz] p [aj] s [ak] p
[il] p a s a p
[iz] p [aj] s [ak] p
[il] p a [sk] [aj] p
[uz] o [ah] s [aj] o
[uk] o a d a o
[uz] o [ah] f [aj] o
[uk] o a [fj] [ah] o
[yz] p [sh] h [sj] p
[yk] p s h s p
[yz] p [sh] h [sj] p
[yk] p s [hj] [sz] p
[thv] o [gc] h [gz] o
[tk] o d h d o
t o f k f o
[tkz] o f [klv] f o
[4l] 8 0 s [ef] f
[qf] t y p [ed] f
[qh] t u p [td] p
[qs] t u o y
1 5 [8hk] [0l] [rk] w
[8of] w r u [rd] w
[8od] w r y [uf] [yh]
[uh] t y o s t
[^f] h l q e [Ed] i z
[thl] E s t f [qd]
[9ph] q e t [dg] 0
[qsf] e t u o y
[wu] t [yfk] [tl] [yk] o
d a t y d
[0s] e y o u
w r [uf] [ok] [pzv]
t i p f b g
g b f [gb]
[ps] j b k
l b k [hm]
[sfv] - v - x-d
v
n- z
[4sfl] 8 0 e 0 d h k
h g d [adz] o i y r [fx] 9
[4fx] 8 0 o a o
[8lm] [wkn] e [fx] q [dz]
[1ahk] 5 [8a] [0s] [wa] [yo]
[8y] w [rgjc] y [fhx]
[7dgz] q e r y x
[H3sl] 7 9 W t O s O t
[6toa] 0 [esl] e [tdz] u
[ef] j l t x [okn] r [tlm] 9
[5h] l z v 9 w r t h
[wl] [yh] [ol] c r x
[4fjx] 8 q w e [tx]
[qjz] [tl] i w e l
[2jv] 6 9 0 q e
[9vn] [qk] [ex] [tb] [0v] [qs]
[6lxbm] 8 0 [wsf] e t
q w [tf] h z e [wk] q
[7ofh] 0 w r u o
[wa] u f h k
[qm] u n [am] v s m
h g f
[tm] u O n m [sv] m
d m v a

`
});
