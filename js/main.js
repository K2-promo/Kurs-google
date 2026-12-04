$(document).ready(function(){
	

  $.fn.animated = function(inEffect) {
    $(this).each(function() {
		var ths = $(this);
		ths.css("opacity", "0").addClass("animated").waypoint(function(dir) {
		if (dir === "down") {
			ths.addClass(inEffect).css("opacity", "1");
		};
		}, {
			offset: "90%"
		});

	});
   };


	$(".animation_1").animated("fadeInRight");
	$(".animation_2").animated("fadeInLeft");
	if($(window).width() > 768) {
		$(".animation_3").animated("bounceIn");
	}
	
	$("#faq div.question").on("click", function (e) {
    	$(this).toggleClass("active").next().slideToggle();
    	$(this).parent().siblings().find(".question").removeClass("active");
    	$(this).parent().siblings().find(".answer").slideUp();
	});

	$("#program div.question").on("click", function (e) {
    	$(this).toggleClass("active").next().slideToggle();
    	$(this).parent().siblings().find(".question").removeClass("active");
    	$(this).parent().siblings().find(".answer").slideUp();
	});
	
	var win_height = $(window).height();
	$(window).resize(function() {
		win_height = $(window).height();
	});

	$(window).scroll(function () {		
		if($(window).width() < 768) {
			if ($(this).scrollTop() > win_height ) {
				$('.fixed_btn').fadeIn();
			} else {
				$('.fixed_btn').fadeOut();
			}
		}
	});
	
	/************** scroll top ************/
	const scrollTopBtn = document.querySelector('.js-scroll-top');
	if (scrollTopBtn && $(window).width() < 768) {
	  scrollTopBtn.onclick = () => {
		window.scrollTo({top: 0, behavior: 'smooth'});
	  }
	  
	  const progressPath = document.querySelector('.scroll-top path');
	  const pathLength = progressPath.getTotalLength();
	  progressPath.style.transition = progressPath.style.WebkitTransition = 'none';
	  progressPath.style.strokeDasharray = `${pathLength} ${pathLength}`;
	  progressPath.style.strokeDashoffset = pathLength;
	  progressPath.getBoundingClientRect();
	  progressPath.style.transition = progressPath.style.WebkitTransition = 'stroke-dashoffset 10ms linear';		
	  const updateProgress = function() {
		const scroll = window.scrollY || window.scrollTopBtn || document.documentElement.scrollTopBtn;

		const docHeight = Math.max(
		  document.body.scrollHeight, document.documentElement.scrollHeight,
		  document.body.offsetHeight, document.documentElement.offsetHeight,
		  document.body.clientHeight, document.documentElement.clientHeight
		);

		const windowHeight = Math.max(document.documentElement.clientHeight, window.innerHeight || 0);

		const height = docHeight - windowHeight;
		var progress = pathLength - (scroll * pathLength / height);
		progressPath.style.strokeDashoffset = progress;
	  }

	  updateProgress();
	  const offset = 100;

	  window.addEventListener('scroll', function(event) {
		updateProgress();

		//Scroll back to top
		const scrollPos = window.scrollY || window.scrollTopBtn || document.getElementsByTagName('html')[0].scrollTopBtn;
		scrollPos > offset ? scrollTopBtn.classList.add('is-active') : scrollTopBtn.classList.remove('is-active');

	  }, false);
	}
})