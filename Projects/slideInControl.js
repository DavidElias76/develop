
// building a slide in  on scroll image

// You can grab the debounce funtion over the internet and it will run the function checkslide every 20 milliseconds
// Add a debounce when dealing with the event listener scroll

// understood the concept but needs a recap again

function debounce(func, wait = 20, immediate = true) {
      var timeout;
      return function() {
        var context = this, args = arguments;
        var later = function() {
          timeout = null;
          if (!immediate) func.apply(context, args);
        };
        var callNow = immediate && !timeout;
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
        if (callNow) func.apply(context, args);
      };
    }

const sliderImages = document.querySelectorAll(".slide-in")

function checkSlide(e) {
    console.log(window.scrollY); //gives you the pixels when scrolling down(y-axix);
    sliderImages.forEach(sliderImage => {
        // gives you a pixel level when the image should be slide in at
        // half  way through the image
      const slideInAt = (window.scrollY + window.innerHeight) - sliderImage.height / 2; // gives te pixels of where you currently are at the bottom
      console.log(slideInAt);
    //   bottom of the image
      const imageBottom =sliderImage.offsetTop + sliderImage.height;
      const isHalfShown = slideInAt >  sliderImage.offsetTop;
      const isNotScrolledPast =  window.scrollY < imageBottom;

      if(isHalfShown && isNotScrolledPast){
        sliderImage.classList.add('active')
      }else{

          sliderImage.classList.remove('active')
      }
    })
}
window.addEventListener('scroll',  debounce(checkSlide)); // when the image is scrolled