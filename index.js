<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Security</title>

<style>

body{
margin:0;
font-family:system-ui;
background:#0f0f0f;
color:white;
overflow:hidden;
}

/* SPLASH */

#splash{
position:fixed;
width:100%;
height:100%;
background:#16c96b;
display:flex;
flex-direction:column;
align-items:center;
justify-content:center;
z-index:10;
}

.logo{
width:90px;
height:90px;
border-radius:25px;
background:white;
display:flex;
align-items:center;
justify-content:center;
font-size:40px;
}

.loading{
margin-top:40px;
width:150px;
height:4px;
background:rgba(255,255,255,0.3);
border-radius:5px;
overflow:hidden;
}

.bar{
height:100%;
width:0%;
background:white;
animation:load 2.5s forwards;
}

@keyframes load{
100%{width:100%}
}

/* APP */

#app{
position:absolute;
top:100%;
width:100%;
height:100%;
background:#0f0f0f;
transition:0.7s;
overflow:auto;
}

.header{
padding:20px;
font-size:22px;
font-weight:bold;
}

.scan{
text-align:center;
margin-top:30px;
}

/* CIRCLE */

.circle{
width:200px;
height:200px;
border-radius:50%;
margin:auto;
display:flex;
align-items:center;
justify-content:center;
font-size:45px;
font-weight:bold;
position:relative;
overflow:hidden;
background:#1c1c1c;
box-shadow:0 0 35px rgba(22,201,107,0.5);
}

.circle span{
z-index:2;
}

/* WAVE */

.wave{
position:absolute;
width:200px;
height:200px;
border-radius:50%;
overflow:hidden;
}

.wave::before,
.wave::after{
content:"";
position:absolute;
width:200%;
height:200%;
top:60%;
left:-50%;
background:rgba(22,201,107,0.6);
border-radius:40%;
animation:waveMove 6s linear infinite;
}

.wave::after{
background:rgba(22,201,107,0.4);
animation-duration:8s;
}

@keyframes waveMove{
0%{transform:rotate(0deg)}
100%{transform:rotate(360deg)}
}

/* STATUS */

.status{
text-align:center;
margin-top:10px;
opacity:0.8;
}

#memindai{
text-align:center;
margin-top:10px;
color:#9aa;
}

.action{
text-align:center;
margin-top:20px;
display:none;
}

.action button{
background:#16c96b;
border:none;
padding:12px 25px;
border-radius:20px;
font-size:16px;
color:white;
}

/* GRID */

.grid{
display:grid;
grid-template-columns:1fr 1fr;
gap:15px;
padding:20px;
}

.card{
background:#1c1c1c;
padding:20px;
border-radius:15px;
text-align:center;
}

.card:active{
transform:scale(0.95);
}

.icon{
font-size:30px;
margin-bottom:5px;
}

/* EFFECT */

.effect{
text-align:center;
margin-top:15px;
display:none;
}

.spin{
font-size:35px;
animation:spin 1s linear infinite;
}

@keyframes spin{
100%{transform:rotate(360deg)}
}

/* SAPU */

.sweep{
font-size:35px;
animation:sweep 0.8s ease-in-out infinite;
}

@keyframes sweep{
0%{transform:rotate(-25deg) translateX(-6px)}
50%{transform:rotate(15deg) translateX(6px)}
100%{transform:rotate(-25deg) translateX(-6px)}
}

.complete{
color:#16c96b;
font-weight:bold;
}

/* TOAST */

.toast{
position:fixed;
bottom:80px;
left:50%;
transform:translateX(-50%);
background:#1c1c1c;
padding:12px 20px;
border-radius:20px;
font-size:14px;
opacity:0;
transition:0.4s;
box-shadow:0 5px 20px rgba(0,0,0,0.5);
}

.toast.show{
opacity:1;
bottom:100px;
}

</style>
</head>

<body>

<div id="splash">
<div class="logo">🛡️</div>

<div class="loading">
<div class="bar"></div>
</div>
</div>

<div id="app">

<div class="header">
Security
</div>

<div class="scan">

<div class="circle" id="circle">
<span id="score">0</span>
</div>

<div class="status" id="status">
Scanning system...
</div>

<p id="memindai">7.2 GB memindai files</p>

<div class="action" id="cleanBtn">
<button onclick="clean()">Clean Now</button>
</div>

<div class="effect" id="effect">
<div id="effectIcon" class="spin">⚙️</div>
<p id="effectText">Processing...</p>
</div>

</div>

<div class="grid">

<div class="card" onclick="feature('boost')">
<div class="icon">⚡</div>
Boost
</div>

<div class="card" onclick="feature('battery')">
<div class="icon">🔋</div>
Battery
</div>

<div class="card" onclick="feature('cleaner')">
<div class="icon">🧹</div>
Cleaner
</div>

<div class="card" onclick="feature('security')">
<div class="icon">🛡️</div>
Security
</div>

</div>

</div>

<div class="toast" id="toastMsg"></div>

<script>

function vibrate(){
if(navigator.vibrate){
navigator.vibrate(40)
}
}

/* buka aplikasi */

setTimeout(()=>{

document.getElementById("splash").style.display="none"
document.getElementById("app").style.top="0"

startScan()

},2600)

/* scan */

function startScan(){

let score=0
let text=document.getElementById("score")
let status=document.getElementById("status")
let circle=document.getElementById("circle")

let scan=setInterval(()=>{

score++

text.innerText=score

if(score>=100){

clearInterval(scan)

status.innerText="System secure"

document.getElementById("cleanBtn").style.display="block"

let wave=document.createElement("div")
wave.className="wave"
circle.appendChild(wave)

}

},40)

}

/* CLEAN */

function clean(){

vibrate()

let memindai=document.getElementById("memindai")

showEffect("🧹","Cleaning memindai files...")

let size=7.2

let cleaner=setInterval(()=>{

size=size-0.4

if(size<=0){

clearInterval(cleaner)

memindai.innerText="0 MB memindai files"

completeEffect()

showToast("Berhasil membersihkan 179 MB")

}else{

memindai.innerText=size.toFixed(1)+" GB memindai files"

}

},200)

}

/* fitur */

function feature(type){

vibrate()

if(type=="boost"){
showEffect("⚡","Boosting memory...")
}

if(type=="battery"){
showEffect("🔋","Optimizing battery...")
}

if(type=="cleaner"){
showEffect("🧹","Scanning memindai files...")
}

if(type=="security"){
showEffect("🛡️","Security scanning...")
}

setTimeout(completeEffect,2000)

}

/* EFFECT */

function showEffect(icon,text){

let box=document.getElementById("effect")
let iconEl=document.getElementById("effectIcon")
let textEl=document.getElementById("effectText")

iconEl.innerText=icon

if(icon=="🧹"){
iconEl.className="sweep"
}else{
iconEl.className="spin"
}

textEl.innerText=text

box.style.display="block"

}

function completeEffect(){

let iconEl=document.getElementById("effectIcon")
let textEl=document.getElementById("effectText")

iconEl.className=""
iconEl.innerText="✔"

textEl.innerHTML="<span class='complete'>Completed</span>"

setTimeout(()=>{

document.getElementById("effect").style.display="none"

},1200)

}

/* TOAST */

function showToast(text){

let toast=document.getElementById("toastMsg")

toast.innerText=text

toast.classList.add("show")

setTimeout(()=>{

toast.classList.remove("show")

},2000)

}

</script>

</body>
</html>
