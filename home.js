const h1 = document.getElementById("h1");
const btn = document.getElementById("btn");
const btn2 = document.getElementById("btn2");
btn.addEventListener("click", ()=>{
    h1.innerHTML = "سلام و وقت تان بخیر"
});
btn2.addEventListener("click", ()=>{
h1.innerHTML = ""
})


