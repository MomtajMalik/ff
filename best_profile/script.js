let ham=document.getElementById("ham")
let nav=document.getElementsByClassName("nav")[0]
let navlist_second=document.getElementsByClassName("nav-list-second")[0]

ham.addEventListener('click',()=>{
  nav.classList.toggle("active-nav")
  navlist_second.classList.toggle("active-nav-list-second")

  if( nav.classList.contains("active-nav")){
     ham.src="/best-img/cross.svg"
      
    
  }
  else{
      ham.src="/best-img/menu-02-stroke-rounded (1).svg"
  }
})

     var typed = new Typed('.profession', {
      strings: ['Web Developer', 'Software Developer','Full Stack Developer', 'Programmer','MERN Stack Developer'],
      typeSpeed: 150,
      backSpeed:150,
      loop:true,
    });
