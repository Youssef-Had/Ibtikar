


    
    
const headerShrink = document.getElementById('header-shrink');
const logo = document.getElementById('logo');
const burger = document.getElementById('burger');

headerShrink.classList.add('header-ex');

window.addEventListener('scroll', function(){
    let scroll_y = window.scrollY;
    headerShrink.style.height = `70px`;
    headerShrink.style.borderBottom = `0.3px solid gray`;
    burger.style.marginTop = `0px`;
});

/*     header   */

const navHeader = document.querySelector('.header nav');

burger.addEventListener('click', function () {  
    if(window.innerWidth <= 900){ 
        window.addEventListener('scroll', function(){
            let scroll_y = window.scrollY;
            if(window.innerWidth <= 900){ 
                navHeader.style.display = `none`;
            }else{
                navHeader.style.display = `flex`;
            }
            burger.src = "./images/menu-icon.png";
        });       
        if( burger.src.match('./images/menu-icon.png') ){
            navHeader.style.display = `flex`;
            headerShrink.style.height = `450px`;
            burger.src = "./images/close-menu.png";
        }else{
            burger.src = "./images/menu-icon.png";
            navHeader.style.display = `none`;
            headerShrink.style.height = `80px`;
        }
    }   
});

const scrollUp = document.querySelector('.scroll-up');
scrollUp.style.display = "none";  
window.addEventListener('scroll', function(){
    let scroll_y = window.scrollY;
    if(this.scrollY >= "3000") {
        scrollUp.style.display = "flex"; 
    }else{
        scrollUp.style.display = "none"; 
    }
});

    
function scrollup () {
    window.scrollTo({
        top: 0,
        behavior: "smooth",
    });
};