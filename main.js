//----Mobile menu start
$('.mobile-hide').hide();

$('.mobile-show').show();

$('.mobile-menu').hide();


$('.mobile-show').click(function(){
  $('.mobile-menu').slideDown();
  $('.mobile-show').hide();
  $('.mobile-hide').show();
});

$('.mobile-hide').click(function(){
  $('.mobile-menu').slideUp();
  $('.mobile-show').show();
  $('.mobile-hide').hide();
});

$('.click-menu').click(function(){
  $('.mobile-menu').slideUp();
  $('.mobile-show').show();
  $('.mobile-hide').hide();
})

$('.mobile-link').click(function () {
  $(this).next('.mobile-submenu').slideToggle();
  $(this).parent().toggleClass('active');


  $(this)
    .parent()
    .siblings('.mobile-dropdown')
    .removeClass('active')
    .find('.mobile-submenu')
    .slideUp();
});