//   for slide crousel  //
$(document).ready(function () {
    $('.carousel').slick({
      slidesToShow: 1, // Show 1 slide at a time (each slide contains 8 boxes)
      slidesToScroll: 1,
      rows: 2, // Two rows of boxes
      slidesPerRow: 4, // Four boxes per row
      infinite: true,
      dots: true,
      arrows: true,
      responsive: [
        {
          breakpoint: 992, 
          settings: {
            rows: 2,
            slidesPerRow: 3 
          }
        },
        {
          breakpoint: 768, 
          settings: {
            rows: 3,
            slidesPerRow: 2 
          }
        }
      ]
    });
  });

//   



function toggleForm() {
    const title = document.getElementById('formTitle');
    const confirmGroup = document.getElementById('confirmPasswordGroup');
    const toggleBtn = document.querySelector('.facebook-form button.btn-link');
    
    if (title.innerText === 'Sign Up') {
      title.innerText = 'Login';
      confirmGroup.style.display = 'none';
      toggleBtn.innerText = 'Switch to Sign Up';
    } else {
      title.innerText = 'Sign Up';
      confirmGroup.style.display = 'block';
      toggleBtn.innerText = 'Switch to Login';
    }
  }