const ctaButton = document.getElementById('ctaButton');

if (ctaButton) {
  ctaButton.addEventListener('click', () => {
    alert('Welcome to SpeakFlow! Your English journey starts today.');
  });
}

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

  anchor.addEventListener('click', function (e) {

    e.preventDefault();

    document.querySelector(
      this.getAttribute('href')
    ).scrollIntoView({
      behavior: 'smooth'
    });

  });

});
