$(document).ready(function () {
  // Smooth scroll + Active link
  $(".nav-link").click(function (e) {
    e.preventDefault();
    $(".nav-link").removeClass("active");
    $(this).addClass("active");
    $("html, body").animate(
      { scrollTop: $($(this).attr("href")).offset().top - 50 },
      600
    );
  });

  // Burger Menu
  $(".nav__burger").click(function () {
    $(".nav").toggleClass("nav--open");
  });

  // Scroll Top Button
  $(window).scroll(function () {
    if ($(this).scrollTop() > 200) {
      $(".to-top").fadeIn();
    } else {
      $(".to-top").fadeOut();
    }
  });

  $(".to-top").click(function () {
    $("html, body").animate({ scrollTop: 0 }, 600);
  });

  // Skills animation
  $(window).on("scroll", function () {
    $(".skill__bar span").each(function () {
      let pos = $(this).offset().top;
      let winTop = $(window).scrollTop() + $(window).height();
      if (winTop > pos) {
        $(this).css("width", $(this).data("width"));
      }
    });
  });

  // Filter Projects
  $(".filter__btn").click(function () {
    let value = $(this).attr("data-filter");
    $(".filter__btn").removeClass("active");
    $(this).addClass("active");

    if (value === "all") {
      $(".project-card").show(300);
    } else {
      $(".project-card").not(`[data-category=${value}]`).hide(300);
      $(".project-card").filter(`[data-category=${value}]`).show(300);
    }
  });

// ===== Theme toggle (light/dark) =====
const savedTheme = localStorage.getItem("theme");

// لو فيه ثيم متسجل قبل كده
if (savedTheme === "light") {
  $("body").addClass("light");
  $(".toggle-theme").text("🌞");
} else {
  $("body").removeClass("light");
  $(".toggle-theme").text("🌙");
}

// عند الضغط على الزر
$(".toggle-theme").on("click", function () {
  $("body").toggleClass("light");

  const mode = $("body").hasClass("light") ? "light" : "dark";
  localStorage.setItem("theme", mode);

  $(this).text(mode === "light" ? "🌞" : "🌙");
});



  // Modal
  $(".view-project").click(function () {
    $(".modal").css("display", "flex").hide().fadeIn();
  });

  $(".modal__close, .modal").click(function (e) {
    if (e.target === this) $(".modal").fadeOut();
  });

// Contact Form + Google Apps Script 
const form = document.getElementById("contactForm");
  const formMsg = document.getElementById("formMsg");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const data = {
      name: document.getElementById("name").value,
      email: document.getElementById("email").value,
      message: document.getElementById("message").value
    };

    try {
      const response = await fetch("https://script.google.com/macros/s/AKfycbxz5Zmwx6LrIMUad8a-sboEQngnajO99yzc9bIiJ5Ytt7A9t_xBqeO1U3HOU3SNunr1AA/exec", {
        method: "POST",
        body: JSON.stringify(data),
      });
      const result = await response.json();
      if(result.status === "success") {
        formMsg.innerHTML = "<p style='color:green'>Message sent successfully ✔</p>";
        form.reset();
      }
    } catch (err) {
      formMsg.innerHTML = "<p style='color:red'>Something went wrong ❌</p>";
      console.error(err);
    }
  });



  // Typewriter Effect
  let words = ["Samir", "a Developer", "a Freelancer"];
  let i = 0, j = 0;
  let current = "";
  let isDeleting = false;

  function type() {
    if (i < words.length) {
      if (!isDeleting && j <= words[i].length) {
        current = words[i].substring(0, j++);
        $("#typewriter").text(current);
      }

      if (isDeleting && j >= 0) {
        current = words[i].substring(0, j--);
        $("#typewriter").text(current);
      }

      if (j == words[i].length) {
        isDeleting = true;
        setTimeout(type, 1500);
        return;
      }

      if (isDeleting && j === 0) {
        isDeleting = false;
        i++;
        if (i === words.length) i = 0;
      }
    }
    setTimeout(type, isDeleting ? 50 : 120);
  }
  type();
});

