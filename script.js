let icon = document.getElementById("icon")

icon.addEventListener("click",()=>{
    document.body.classList.toggle("darkTheme");
    if(document.body.classList.contains("darkTheme")){
        icon.src = "../Projects/pictures/sun.png"
    }
    else {
        icon.src = "../Projects/pictures/moon.png"}
})

// Mobile nav toggle
const navToggleButton = document.querySelector('.nav-toggle');
const nav = document.getElementById('site-nav');
if(navToggleButton && nav){
    navToggleButton.addEventListener('click', (e)=>{
        e.stopPropagation();
        const isOpen = nav.classList.toggle('open');
        navToggleButton.setAttribute('aria-expanded', String(isOpen));
    });
    // Close when clicking a link
    nav.querySelectorAll('a').forEach(a => {
        a.addEventListener('click', ()=>{
            nav.classList.remove('open');
            navToggleButton.setAttribute('aria-expanded', 'false');
        });
    });
    // Close when clicking outside
    document.addEventListener('click', (e)=>{
        if(!nav.contains(e.target) && !navToggleButton.contains(e.target)){
            if(nav.classList.contains('open')){
                nav.classList.remove('open');
                navToggleButton.setAttribute('aria-expanded', 'false');
            }
        }
    });
}