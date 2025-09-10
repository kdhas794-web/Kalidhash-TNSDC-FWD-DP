// Animate skill bars

window.addEventListener('scroll', () => {

  const skills = document.querySelectorAll('.skill-bar div');

  const trigger = window.innerHeight;

  skills.forEach(skill => {

    const skillTop = skill.getBoundingClientRect().top;

    if(skillTop < trigger) {

      skill.style.width = skill.style.width; // initial width from CSS inline style

    }

  });

});

// Contact form message

const form = document.getElementById('contactForm');

const successMessage = document.getElementById('successMessage');

form.addEventListener('submit', (e) => {

  e.preventDefault();

  successMessage.style.display = 'block';

  form.reset();

});