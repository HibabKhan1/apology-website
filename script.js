function openEnvelope(){
document.getElementById("envelope").style.display="none";
document.getElementById("main").classList.remove("hidden");
}

function start(){
document.querySelector(".card").classList.add("hidden");
document.getElementById("msg").classList.remove("hidden");

let text="I am really sorry if I hurt you 🥺 You mean a lot to me ❤️";
let i=0;

function type(){
if(i<text.length){
document.getElementById("type").innerHTML+=text[i];
i++;
setTimeout(type,30);
}
}
type();
}

function showGallery(){
document.getElementById("msg").classList.add("hidden");
document.getElementById("gallery").classList.remove("hidden");
}

function showChoice(){
document.getElementById("gallery").classList.add("hidden");
document.getElementById("choice").classList.remove("hidden");
}

/* YES BUTTON */
document.getElementById("yes").onclick = () => {
  document.getElementById("choice").classList.add("hidden");
  document.getElementById("final").classList.remove("hidden");

  confetti({
    particleCount: 200,
    spread: 120,
    origin: { y: 0.6 }
  });
};
/* NOT YET BUTTON FIXED */
const no=document.getElementById("no");

no.addEventListener("mouseover",()=>{
no.style.position="absolute";
no.style.left=Math.random()*80+"vw";
no.style.top=Math.random()*80+"vh";
});