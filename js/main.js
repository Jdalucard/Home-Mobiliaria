$(document).ready(function () {
  var currentLanguage = "es";

  function updateLanguageDropdown() {
    if (currentLanguage === "es") {
      $('.language-selector .dropdown-item[data-lang="es"]')
        .parent("li")
        .hide();
      $('.language-selector .dropdown-item[data-lang="en"]')
        .parent("li")
        .show();
    } else {
      $('.language-selector .dropdown-item[data-lang="en"]')
        .parent("li")
        .hide();
      $('.language-selector .dropdown-item[data-lang="es"]')
        .parent("li")
        .show();
    }
  }

  updateLanguageDropdown();
  $('.language-selector .dropdown-item[data-lang="es"]').addClass("active");

  $(
    ".language-selector .dropdown-item, .language-selector-mobile .dropdown-item"
  ).on("click", function (e) {
    e.preventDefault();
    var lang = $(this).data("lang");
    var $item = $(this);

    $(
      ".language-selector .dropdown-item, .language-selector-mobile .dropdown-item"
    ).removeClass("active");

    $item.addClass("active");

    if (lang === "en") {
      $(
        "#flagImage, #flagImageMobile, .language-selector.dropdown button img, .language-selector-mobile.dropdown button img"
      ).attr("src", "Assets/eng_flag.svg");
      currentLanguage = "en";
    } else {
      $(
        "#flagImage, #flagImageMobile, .language-selector.dropdown button img, .language-selector-mobile.dropdown button img"
      ).attr("src", "Assets/spain_flag.svg");
      currentLanguage = "es";
    }

    // Update dropdown to show only the non-selected option
    updateLanguageDropdown();
  });

  // Mobile Sidebar Toggle
  $("#mobileMenuToggle").on("click", function () {
    $("#mobileSidebar").toggleClass("active");
    $("#mobileSidebarOverlay").toggleClass("active");
    $("body").toggleClass("sidebar-open");
  });

  // Cerrar sidebar al hacer clic en el overlay
  $("#mobileSidebarOverlay").on("click", function () {
    $("#mobileSidebar").removeClass("active");
    $("#mobileSidebarOverlay").removeClass("active");
    $("body").removeClass("sidebar-open");
  });

  // Cerrar sidebar con el botón de cerrar
  $("#mobileSidebarClose").on("click", function () {
    $("#mobileSidebar").removeClass("active");
    $("#mobileSidebarOverlay").removeClass("active");
    $("body").removeClass("sidebar-open");
  });

  // Toggle dropdown de Propiedades en móvil
  $("#mobilePropiedadesDropdown").on("click", function (e) {
    e.preventDefault();
    $(this).closest(".mobile-sidebar-dropdown").toggleClass("active");
  });

  // Cerrar sidebar al hacer clic en un enlace
  $(".mobile-sidebar-link:not(.dropdown-toggle)").on("click", function (e) {
    var href = $(this).attr("href");
    if (href && href !== "#") {
      e.preventDefault();
      $(".mobile-sidebar-link").removeClass("active");
      $(this).addClass("active");

      // Cerrar el sidebar después de hacer clic
      $("#mobileSidebar").removeClass("active");
      $("#mobileSidebarOverlay").removeClass("active");
      $("body").removeClass("sidebar-open");

      // Smooth scroll
      var target = $(href);
      if (target.length) {
        var offset = 60;
        $("html, body")
          .stop()
          .animate(
            {
              scrollTop: target.offset().top - offset,
            },
            1000
          );
      }
    }
  });

  $(".mobile-sidebar-submenu a").on("click", function (e) {
    var href = $(this).attr("href");
    if (href && href !== "#") {
      e.preventDefault();

    
      $("#mobileSidebar").removeClass("active");
      $("#mobileSidebarOverlay").removeClass("active");
      $("body").removeClass("sidebar-open");

      var target = $(href);
      if (target.length) {
        var offset = 60;
        $("html, body")
          .stop()
          .animate(
            {
              scrollTop: target.offset().top - offset,
            },
            1000
          );
      }
    }
  });

  $('a[href^="#"]').on("click", function (e) {
    var href = $(this).attr("href");

    if (
      $(this).hasClass("dropdown-toggle") ||
      $(this).closest(".dropdown-toggle").length
    ) {
      return;
    }

    e.preventDefault();
    var target = $(href);
    if (target.length) {
      var offset = $(window).width() <= 991 ? 60 : 80;
      $("html, body")
        .stop()
        .animate(
          {
            scrollTop: target.offset().top - offset,
          },
          1000
        );
    }
  });

  $("#toSearch").on("click", function (e) {
    e.preventDefault();
    var searchSection = $(".search-container");
    if (searchSection.length) {
      $("html, body")
        .stop()
        .animate(
          {
            scrollTop: searchSection.offset().top - 100,
          },
          1000
        );
    }
  });

  $("#searchForm").on("submit", function (e) {
    e.preventDefault();
    var searchData = {
      estado: $("#estado").val(),
      tipo: $("#tipo").val(),
      poblacion: $("#poblacion").val(),
      banos: $("#banos").val(),
      precioHasta: $("#precio-hasta").val(),
      piscina: $("#piscina").is(":checked"),
    };
    console.log("Búsqueda realizada:", searchData);

    alert("Búsqueda realizada con los filtros seleccionados");
  });

  $("#clearFilters, #clearFiltersMobile").on("click", function () {
    $("#searchForm")[0].reset();
    console.log("Filtros limpiados");
  });

  $("#advancedSearch").on("click", function () {
    alert("Búsqueda avanzada - Funcionalidad a implementar");
  });

  $("#contactForm").on("submit", function (e) {
    e.preventDefault();
    var formData = {
      nombre: $(this).find('input[type="text"]').val(),
      telefono: $(this).find('input[type="tel"]').val(),
      email: $(this).find('input[type="email"]').val(),
      mensaje: $(this).find("textarea").val(),
    };
    console.log("Formulario enviado:", formData);
    alert(
      "¡Gracias por contactarnos! Nos pondremos en contacto contigo pronto."
    );
    $(this)[0].reset();
  });

  $("#favoritesBtn").on("click", function (e) {
    e.preventDefault();
    var heartIcon = $(this).find(".heart-icon");
    if (heartIcon.hasClass("active")) {
      heartIcon
        .removeClass("active")
        .attr("src", "Assets/Icon feather-heart-outline.svg");
    } else {
      heartIcon.addClass("active").attr("src", "Assets/icon_heart_fill.svg");
    }
  });

  $(".bi-heart, .bi-heart-fill").on("click", function (e) {
    e.preventDefault();
    $(this).toggleClass("bi-heart bi-heart-fill");
    if ($(this).hasClass("bi-heart-fill")) {
      $(this).addClass("gold-text");
    } else {
      $(this).removeClass("gold-text");
    }
  });

  $(window).on("scroll", function () {
    if ($(window).scrollTop() > 100) {
      $(".navbar").addClass("scrolled");
    } else {
      $(".navbar").removeClass("scrolled");
    }
  });

  $(".property-card").hover(
    function () {
      $(this).find(".property-info").addClass("shadow-lg");
    },
    function () {
      $(this).find(".property-info").removeClass("shadow-lg");
    }
  );

  $(".category-card").on("click", function () {
    var category = $(this).find("h3").text();
    console.log("Categoría seleccionada:", category);
  });

  $(".category-card-future").on("mouseenter", function () {
    $(".property-Future").addClass("hover-bg");
  });

  $(".category-card-future").on("mouseleave", function () {
    $(".property-Future").removeClass("hover-bg");
  });

  $(window).on("scroll", function () {
    $(".category-card, .news-card").each(function () {
      var elementTop = $(this).offset().top;
      var elementBottom = elementTop + $(this).outerHeight();
      var viewportTop = $(window).scrollTop();
      var viewportBottom = viewportTop + $(window).height();

      if (elementBottom > viewportTop && elementTop < viewportBottom) {
        $(this).addClass("fade-in");
      }
    });
  });

  $(".category-card").css("opacity", "0");

  $(".fade-in").css({
    opacity: "1",
    transition: "opacity 0.6s ease-in",
  });
});
