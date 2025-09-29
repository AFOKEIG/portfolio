let icon = document.getElementById("icon")

icon.addEventListener("click",()=>{
    document.body.classList.toggle("darkTheme");
    if(document.body.classList.contains("darkTheme")){
        icon.src = "../Projects/pictures/sun.png"
    }
    else {
        icon.src = "../Projects/pictures/moon.png"}
})