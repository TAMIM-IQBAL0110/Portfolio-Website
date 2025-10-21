
const navbarToggle = document.querySelector('.navbar-toggle');
const navbarMenu = document.querySelector('.navbar-menu');
const navLinks = document.querySelectorAll('.navbar-menu li a');
const sections = document.querySelectorAll('section');

// Toggle mobile menu
navbarToggle.addEventListener('click', () => {
  navbarToggle.classList.toggle('active');
  navbarMenu.classList.toggle('active');
});

// Add active class on click + close menu on mobile
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    navLinks.forEach(nav => nav.classList.remove('active'));
    link.classList.add('active');
    // Close mobile nav
    navbarToggle.classList.remove('active');
    navbarMenu.classList.remove('active');
  });
});
// ScrollSpy: Highlight nav link based on scroll
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 150;
    const sectionHeight = section.offsetHeight;
    if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
      current = section.getAttribute('id');
    }
  });
  navLinks.forEach(link => {
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
    else {
      link.classList.remove('active');
    }
  });
});



//contact section 
    emailjs.init("nXpz9HRHGK1P3kzs3");
    const form = document.getElementById("contact-form");
    const fullname = document.getElementById('fullname');
    const email = document.getElementById('email');
    const esubject = document.getElementById("esubject");
    const message = document.getElementById("message");
    const mobile = document.getElementById("phone");
    function sendEmail() {
      const templateParams = {
        fullname: fullname.value,
        email: email.value,
        phone: mobile.value,
        subject: esubject.value,
        message: message.value
      };

      emailjs.send("service_ihpebkg", "template_gc1hoaf", templateParams)
        .then(response => {
          console.log("SUCCESS!", response.status, response.text);
          Swal.fire({
            title: "Success!",
            text: "Message sent successfully!",
            icon: "success"
          });
          form.reset();
        }, error => {
          console.error("FAILED...", error);
          Swal.fire({
            title: "Error!",
            text: "Failed to send message. Please try again later.",
            icon: "error"
          });
        });
    }

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      sendEmail();
    });