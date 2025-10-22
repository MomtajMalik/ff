 

    const left =document.querySelector('.arr-left');
     const right =document.querySelector('.arr-right');
      const slider =document.querySelector('.slider');
      
        let images = document.querySelectorAll('.image');
        let sliderNumber =1;
        let length =images.length;
         
        const nextSlider = ()=>{
              slider.style.transform = `translateX(-${sliderNumber*100}%)`;
                  sliderNumber++;
        }
           
        const preSlider = ()=>{
              slider.style.transform = `translateX(-${(sliderNumber-2)*100}%)`;
                  sliderNumber--;
        }

        const getSlider = ()=>{
                 slider.style.transform = `translateX(0px)`;
                sliderNumber = 1;
        }
        const lastSlider = ()=>{
                 slider.style.transform = `translateX(-${(length-1)*100}%)`;
                sliderNumber = length;
        }

        right.addEventListener('click', () => {

        sliderNumber <length ? nextSlider() : getSlider();
                
      });

          left.addEventListener('click', () => {

        sliderNumber >1 ? preSlider() : lastSlider();
                
      });