$(function(){

let turn = "white"
let selectedPiece = null
let selectedPos = null

const letters = ['a','b','c','d','e','f','g','h']

/* POSIÇÃO INICIAL */

let board = {

a8:'rook-black',b8:'knight-black',c8:'bishop-black',d8:'queen-black',e8:'king-black',f8:'bishop-black',g8:'knight-black',h8:'rook-black',
a7:'pawn-black',b7:'pawn-black',c7:'pawn-black',d7:'pawn-black',e7:'pawn-black',f7:'pawn-black',g7:'pawn-black',h7:'pawn-black',

a2:'pawn-white',b2:'pawn-white',c2:'pawn-white',d2:'pawn-white',e2:'pawn-white',f2:'pawn-white',g2:'pawn-white',h2:'pawn-white',
a1:'rook-white',b1:'knight-white',c1:'bishop-white',d1:'queen-white',e1:'king-white',f1:'bishop-white',g1:'knight-white',h1:'rook-white'

}

/* CRIAR TABULEIRO */

for(let r=8;r>=1;r--){

for(let c=0;c<8;c++){

let pos = letters[c]+r
let color = ((r+c)%2==0) ? "light":"dark"

$(".board").append('<div class="square-board '+color+'" data-pos="'+pos+'"></div>')

if(board[pos]){

$('.square-board[data-pos="'+pos+'"]').append('<div class="piece '+board[pos]+'"></div>')

}

}

}

/* SELECIONAR PEÇA */

$(document).on("click",".piece",function(){

$(".square-board").removeClass("possible")

selectedPiece = $(this)
selectedPos = $(this).parent().data("pos")

let piece = $(this).attr("class").split(" ")[1]
let color = piece.split("-")[1]

if(color !== turn) return

showMoves(piece,selectedPos)

})

/* MOSTRAR MOVIMENTOS */

function showMoves(piece,pos){

let type = piece.split("-")[0]
let color = piece.split("-")[1]

if(type=="pawn") pawnMoves(pos,color)
if(type=="rook") rookMoves(pos,color)
if(type=="bishop") bishopMoves(pos,color)
if(type=="queen") queenMoves(pos,color)
if(type=="knight") knightMoves(pos,color)
if(type=="king") kingMoves(pos,color)

}

/* HIGHLIGHT */

function highlight(square){

if(!square) return

$('.square-board[data-pos="'+square+'"]').addClass("possible")

}

/* PEÃO */

function pawnMoves(pos,color){

let col = pos.charCodeAt(0)
let row = parseInt(pos[1])

let dir = (color=="white") ? 1 : -1

let forward = String.fromCharCode(col)+(row+dir)

if(!board[forward]) highlight(forward)

let left = String.fromCharCode(col-1)+(row+dir)
let right = String.fromCharCode(col+1)+(row+dir)

if(board[left] && !board[left].includes(color)) highlight(left)
if(board[right] && !board[right].includes(color)) highlight(right)

}

/* TORRE */

function rookMoves(pos,color){

let col = pos.charCodeAt(0)
let row = parseInt(pos[1])

scanDirection(col,row,0,1,color)
scanDirection(col,row,0,-1,color)
scanDirection(col,row,1,0,color)
scanDirection(col,row,-1,0,color)

}

/* BISPO */

function bishopMoves(pos,color){

let col = pos.charCodeAt(0)
let row = parseInt(pos[1])

scanDirection(col,row,1,1,color)
scanDirection(col,row,-1,1,color)
scanDirection(col,row,1,-1,color)
scanDirection(col,row,-1,-1,color)

}

/* RAINHA */

function queenMoves(pos,color){

rookMoves(pos,color)
bishopMoves(pos,color)

}

/* CAVALO */

function knightMoves(pos,color){

let col = pos.charCodeAt(0)
let row = parseInt(pos[1])

let moves = [

[col+1,row+2],[col-1,row+2],
[col+1,row-2],[col-1,row-2],
[col+2,row+1],[col+2,row-1],
[col-2,row+1],[col-2,row-1]

]

moves.forEach(m=>{

let c = String.fromCharCode(m[0])
let r = m[1]

let sq = c+r

if(board[sq] && board[sq].includes(color)) return

highlight(sq)

})

}

/* REI */

function kingMoves(pos,color){

let col = pos.charCodeAt(0)
let row = parseInt(pos[1])

for(let x=-1;x<=1;x++){

for(let y=-1;y<=1;y++){

if(x==0 && y==0) continue

let sq = String.fromCharCode(col+x)+(row+y)

if(board[sq] && board[sq].includes(color)) continue

highlight(sq)

}

}

}

/* SCAN DIRECTIONS (torre/bispo/rainha) */

function scanDirection(col,row,dx,dy,color){

let c = col
let r = row

while(true){

c += dx
r += dy

if(c<97 || c>104 || r<1 || r>8) break

let sq = String.fromCharCode(c)+r

if(board[sq]){

if(!board[sq].includes(color)) highlight(sq)

break

}

highlight(sq)

}

}

/* MOVER PEÇA */

$(document).on("click",".square-board.possible",function(){

let newPos = $(this).data("pos")

delete board[selectedPos]

board[newPos] = selectedPiece.attr("class").split(" ")[1]

$(this).html(selectedPiece)

turn = (turn=="white") ? "black":"white"

$(".square-board").removeClass("possible")

})

})
