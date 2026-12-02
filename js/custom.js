$(document).ready(function () {
  $(".footer-links-wrapper h3").click(function () {
    if ($(window).width() <= 768) {
      $(this).next("ul").slideToggle(300);
      $(this).toggleClass("expanded");
    }
  });

  $(window).resize(function () {
    if ($(window).width() > 768) {
      $(".footer-links-wrapper ul").show();
    } else {
      $(".footer-links-wrapper ul").hide();
    }

    $(".footer-links-wrapper h3").removeClass("expanded");
  });
});
