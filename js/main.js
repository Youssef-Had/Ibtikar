/* scroll efect two movements */
const containerOpacity = document.getElementById('container1');
const bgScroll = document.getElementById('intro-bg');
const laptopScroll = document.getElementById('laptop');
const bgScroll2 = document.getElementById('laptop-list');

const headerShrink = document.getElementById('header-shrink');
const logo = document.getElementById('logo');
const burger = document.getElementById('burger');


const imagesScroll1 = document.getElementById('images-scroll1');
const imagesScroll2 = document.getElementById('images-scroll2');

containerOpacity.style.display = `flex`;
headerShrink.classList.add('header-ex');
laptopScroll.classList.add('pa');
bgScroll2.classList.add('pa');
laptopScroll.style.top = `-1100px`;
bgScroll2.style.opacity = `0`;

window.addEventListener('scroll', function(){
    let scroll_y = window.scrollY;
    //bgScroll.style.backgroundSize = `${165-scroll_y/16}%`;
    laptopScroll.style.backgroundSize = `${165-scroll_y/7}%`;
    laptopScroll.classList.add('pf');
    bgScroll2.classList.add('pf');
    laptopScroll.style.top = `0px`;
    //containerOpacity.style.display = `flex`;
    
    headerShrink.style.height = `70px`;
    headerShrink.style.borderBottom = `0.3px solid gray`;
    burger.style.marginTop = `0px`;
    imagesScroll1.style.left = `${-3000 + scroll_y/5}px`;
    imagesScroll2.style.right = `${-3000 + scroll_y/5}px`;
    volumeVideoScroll.style.display = "none";
    if(this.scrollY >= "4000") {
        video.pause();
        playvideoControl.src = "./images/play-video.png"; 
        containerOpacity.style.display = `none`;
    }
    console.log(scroll_y);
});

window.addEventListener('scroll', function(){
    let scroll_y = window.scrollY;
    if(window.innerWidth <= 900){ 
        laptopScroll.style.backgroundSize = `${200-scroll_y/9}%`; 
        if(this.scrollY >= "2300") {
            laptopScroll.classList.remove('pf');
            laptopScroll.style.top = `1125px`;
            bgScroll2.style.top = `1125px`;
            bgScroll2.classList.remove('pf');
            bgScroll2.classList.add('pa');
        }
        else if(this.scrollY >= "1800") {
            bgScroll2.style.backgroundSize = `95%`;
            bgScroll2.style.top = `0`;
            laptopScroll.style.top = `0`;
        }
        else if(this.scrollY >= "700") {
            laptopScroll.style.backgroundSize = `95%`;
            bgScroll2.style.backgroundSize = `${420-scroll_y/6}%`;
            bgScroll2.style.opacity = `${0 + scroll_y/1900}`;
            bgScroll2.style.top = `0px`;
            bgScroll2.classList.add('pa');
            containerOpacity.style.display = `none`;
            //containerOpacity.style.display = `none`;
        } 
        else{
            containerOpacity.style.display = `flex`;
            containerOpacity.style.opacity = `${1-scroll_y/200}`; 
            bgScroll2.style.opacity = `0`;
            //containerOpacity.style.display = `flex`;
        }
    }else{
        if(this.scrollY >= "2300") {
            laptopScroll.classList.remove('pf');
            laptopScroll.style.top = `1125px`;
            bgScroll2.style.top = `1125px`;
            bgScroll2.classList.remove('pf');
            bgScroll2.classList.add('pa');
        }
        else if(this.scrollY >= "1800") {
            bgScroll2.style.backgroundSize = `65%`;
            bgScroll2.style.top = `0`;
            laptopScroll.style.top = `0`;
        }
        else if(this.scrollY >= "700") {
            laptopScroll.style.backgroundSize = `65%`;
            bgScroll2.style.backgroundSize = `${420-scroll_y/5}%`;
            bgScroll2.style.opacity = `${0 + scroll_y/1900}`;
            bgScroll2.style.top = `0px`;
            bgScroll2.classList.add('pa');
            containerOpacity.style.display = `none`;
            
        } 
        else{ 
            containerOpacity.style.display = `flex`;
            containerOpacity.style.opacity = `${1-scroll_y/200}`;
            bgScroll2.style.opacity = `0`;
            //containerOpacity.style.display = `flex`;
        }
    
    }
    
});






/*     header   */
const navHeader = document.querySelector('.header nav');
const exitNav = document.querySelector('.header .header-logo .burger');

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



     
const playVideo = document.getElementById('play-video');
const playvideoControl = document.getElementById('play-video-control');
const video = document.querySelector('.video');
const playerControls = document.querySelector('.container2-video .content-video .box-video .player-controls');
video.muted = true;
playVideo.addEventListener('click', function () {
    video.muted = false;
    video.play();
    document.getElementById('play-video').remove();
    playvideoControl.src = "./images/pause-video.png";
    playerControls.style.display = "flex";
}); 


playvideoControl.addEventListener('click', (e) => { 
   
    if (video.paused){
        video.play();
        e.target.src ="./images/pause-video.png";
    }else{
        video.pause();
        e.target.src ="./images/play-video.png";
    }
});

video.addEventListener('timeupdate', function(){
    if(video.ended){
        playvideoControl.setAttribute('src','./images/play-video.png');
    }
});







const volumeVideoControl = document.getElementById('volume-video-control');
const volumeVideoScroll = document.querySelector('.container2-video .content-video .box-video .volume-video-scroll');
var a = 0;

volumeVideoControl.addEventListener('click', function () {    
    volumeVideoScroll.addEventListener('mousemove', (e) => {
        video.volume = e.target.value;
    });
    volumeVideoScroll.style.display = "flex";
    volumeVideoScroll.style.opacity = "1";
    volumeVideoControl.style.display = "none";
    function removeVolumeScroll(){
        volumeVideoScroll.style.display = "none";
        volumeVideoControl.style.display = "flex"; 
    }
    setTimeout(removeVolumeScroll, 3000);   
});















let videos = [
    {
        'id' : 'Exeel home Motion Gree insta_03 - Copy.mp4',
        'title' : 'علينا36477عليناعليناعليناعليناعليناعليناعليناعليناعليناعليناعليناعليناعلينا12',
    },
    {
        'id' : 'snapتصميم برغر.mp4',
        'title' : '42422عليناعل124525يناعليناعليناعليناعليناعليناعليناعليناعليناعليناعليناعليناعلينا',
    },
    {
        'id' : 'Aladdin.mp4',
        'title' : 'علي142412ناعليناعليناعليناعليناعليناعليناعليناعليناعليناعليناعليناعليناعلينا',
    },
    {
        'id' : 'baslia-edit.mp4',
        'title' : 'عليناع568568ليناعليناعليناعليناعليناعليناعليناعليناعليناعليناعليناعليناعلينا',
    },
    {
        'id' : 'comcrafts-so.mp4',
        'title' : 'عليناعلين879780اعليناعليناعليناعليناعليناعليناعليناعليناعليناعليناعليناعلينا',
    },
    {
        'id' : 'covid.mp4',
        'title' : 'علينا780780عليناعليناعليناعليناعليناعليناعليناعليناعليناعليناعليناعليناعلينا',
    },
    {
        'id' : 'deep-edit.mp4',
        'title' : 'علين89-89-عليناعليناعليناعليناعليناعليناعليناعليناعليناعليناعليناعليناعلينا',
    },
    {
        'id' : 'extra.mp4',
        'title' : 'عليناعليناعليناعليناعليناعليناعليناعليناعليناعليناعليناعليناعليناعلينا',
    },
    {
        'id' : 'sahsh_edit-vo2.mp4',
        'title' : 'عليناعليناعليناعليناعليناعليناعليناعليناعليناعليناعليناعليناعليناعلينا',
    },

];

var i = 0;
const titleVideoScroll = document.querySelector('.video-scroll .video-title');
function prevVideo () {
    if(i <= 0){
        i = videos.length;
    }
    titleVideoScroll.style.animation="none";
    titleVideoScroll.style.transform = "translateX(-150%)";
    function addAnimation(){
        titleVideoScroll.style.animation="title 10s linear infinite";
    }
    setTimeout(addAnimation, 1000); 
    i--;
    return setVideo();
             
};

function nextVideo () {
    if(i >= videos.length -1){
        i = -1 ;
    }
    
    titleVideoScroll.style.animation="none";
    titleVideoScroll.style.transform = "translateX(-150%)";
    function addAnimation(){
        titleVideoScroll.style.animation="title 10s linear infinite";
    }
    setTimeout(addAnimation, 1000); 
    i++;
    return setVideo();       
};

  

function setVideo() {
    let videoTitle = document.querySelector('.rate .video-title');
    videoTitle.innerHTML = videos[i]['title'];
    return video.setAttribute('src', `./videos/` + videos[i]['id']);
}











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
}