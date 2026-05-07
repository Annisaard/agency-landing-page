$(document).ready(function () {
  $(window).scroll(function () {
    if ($(window).scrollTop() > 50) {
      $("#header").addClass("scrolled");
    } else {
      $("#header").removeClass("scrolled");
    }
  });

  // Mobile menu
  $("#mobileMenuBtn").click(function () {
    $("#navLinks").toggleClass("active");
  });

  // Close mobile menu
  $(".nav-links a").click(function () {
    $("#navLinks").removeClass("active");
  });

  // Newsletter form
  $("#newsletterForm").submit(function (e) {
    e.preventDefault();

    $("#subscribeSuccess").fadeIn();

    this.reset();
  });

  // Testimonial avatars
  $(".avatar-item").click(function () {
    $(".avatar-item").removeClass("active");

    $(this).addClass("active");
  });
});
