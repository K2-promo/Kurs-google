$(document).ready(function(){

	$(".toggle_menu").click(function () {
		$(".toggle_menu").toggleClass("active");
		$("header").toggleClass("menu_active");
		$(".header_menu").toggleClass("active");
	});
	
	$(".header_menu li a, a.button1, a.button2").click(function () {
		$(".toggle_menu").removeClass("active");
		$("header").removeClass("menu_active");
		$(".header_menu").removeClass("active");
		var e = $(this).attr("href");
		var e = $(e).offset().top;
		if($(window).width() > 768) {
			jQuery("html:not(:animated),body:not(:animated)").animate({scrollTop: e - 50}, 1e3);
		} else {
			jQuery("html:not(:animated),body:not(:animated)").animate({scrollTop: e - 170}, 1e3);
		}
		return false;
	});
	
	$(document).click(function (e) {
		if (!$(e.target).closest(".header_menu, .toggle_menu").length) {
			  $(".toggle_menu").removeClass("active");
			  $("header").removeClass("menu_active");
			  $(".header_menu").removeClass("active");
			}
	});
	
	
	//scroll to ids
	$('a[href^="#"]').on('click',function (e) {
		e.preventDefault();
		console.log('scroll');

		var target = this.hash;
		var $target = $(target);

		$('html, body').stop().animate({
		  'scrollTop': $target.offset().top - 90
		}, 900, 'swing', function () {
		  //window.location.hash = target;
		});
	});

})