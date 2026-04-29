function UN(){
window.location.href="pantalla.html"
}

const canvas = document.getElementById("ci")
const ctx = canvas.getContext("2d")

let posX = 50
let posY = 50

function q7(){
 let img = new Image()
GF.value = parseInt(GF.value) - 133
document.getElementById("PD").innerHTML=GF.value
 img.src = "Ropa item.jpg"

 img.onload = function(){
  ctx.drawImage(img, posX, posY, 100, 100)

  posX += 120

  if(posX > canvas.width - 120){
   posX = 50
   posY += 120
  }
 }
}

function r8(){
let img = new Image()
GF.value = parseInt(GF.value) - 220 
document.getElementById("PD").innerHTML=GF.value
 img.src = "KPOP itmes.png"

 img.onload = function(){
  ctx.drawImage(img, posX, posY, 100, 100)

  posX += 120

  if(posX > canvas.width - 120){
   posX = 50
   posY += 120
  }
 }
}

function s9(){
let img = new Image()
GF.value = parseInt(GF.value) - 130
document.getElementById("PD").innerHTML=GF.value
img.src = "Sultana item.png"

 img.onload = function(){
  ctx.drawImage(img, posX, posY, 100, 100)

  posX += 120

  if(posX > canvas.width - 120){
   posX = 50
   posY += 120
  }
 }
}

function t10(){

 let GF = document.getElementById("GF")
GF.value = parseInt(GF.value) - 189
document.getElementById("PD").innerHTML=GF.value
 let img = new Image()
 img.src = "Vestido item.png"

 img.onload = function(){
  ctx.drawImage(img, posX, posY, 100, 100)

  posX += 120

  if(posX > canvas.width - 120){
   posX = 50
   posY += 120
  }
 }
}

function u11(){
 let img = new Image()
GF.value = parseInt(GF.value) - 215
document.getElementById("PD").innerHTML=GF.value
 img.src = "Video juegos item.png"

 img.onload = function(){
  ctx.drawImage(img, posX, posY, 100, 100)

  posX += 120

  if(posX > canvas.width - 120){
   posX = 50
   posY += 120
  }
 }
}

function w12(){
 let img = new Image()
GF.value = parseInt(GF.value) - 199
document.getElementById("PD").innerHTML=GF.value
 img.src = "carrito control remoto item.jpg"

 img.onload = function(){
  ctx.drawImage(img, posX, posY, 100, 100)

  posX += 120

  if(posX > canvas.width - 120){
   posX = 50
   posY += 120
  }
 }
}

function x13(){
 let img = new Image()
 GF.value = parseInt(GF.value) - 200
 document.getElementById("PD").innerHTML=GF.value
 img.src = "set dibujo item.jpg"

 img.onload = function(){
  ctx.drawImage(img, posX, posY, 100, 100)

  posX += 120

  if(posX > canvas.width - 120){
   posX = 50
   posY += 120
  }
 }
}

function y14(){
 let img = new Image()
 GF.value = parseInt(GF.value) - 230 
 document.getElementById("PD").innerHTML=GF.value
 img.src = "furreal item.jpg"
 img.onload = function(){
  ctx.drawImage(img, posX, posY, 100, 100)

  posX += 120

  if(posX > canvas.width - 120){
   posX = 50
   posY += 120
  }
 }
}

function z15(){
let img = new Image()
GF.value = parseInt(GF.value) - 359
document.getElementById("PD").innerHTML=GF.value
 img.src = "Bicicleta item.jpg"
img.onload = function(){
ctx.drawImage(img, posX, posY, 100, 100)

posX += 120

if(posX > canvas.width - 120){
posX = 50
posY += 120
}
}
}
