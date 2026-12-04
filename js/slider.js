$(document).ready(function(){
	if( $(window).width() < 450 ) {
		$('.audience_top').slick({
				'arrows': false,
				'dots': true,
				'infinite': true,
				'slidesToShow': 1,
				'mobileFirst': true,
				'slidesToScroll': 1,
				'draggable': true,
				'fade': false,
				'infinite': true,
				'pauseOnFocus': true,
				'draggable': true,
				'centerMode': false,
				'dots': true,
				//'initialSlide': 1
		});
		$('.audience_top').slick('refresh');

		$('.audience_bot').slick({
				'arrows': false,
				'dots': true,
				'infinite': true,
				'slidesToShow': 1,
				'mobileFirst': true,
				'slidesToScroll': 1,
				'draggable': true,
				'fade': false,
				'infinite': true,
				'pauseOnFocus': true,
				'draggable': true,
				'centerMode': false,
				'dots': true,
		});
		$('.audience_bot').slick('refresh');
	}

	// $('.audience_top').slick({
	// 	'slidesToShow': 1,
	// 	'arrows': false,
	// 	'dots': true,
	// 	'responsive': [
	// 		{
	// 		'breakpoint': 360,
	// 		'settings': {
	// 			'slidesToShow': 1
	// 			}
	// 		}
	// 	],
	// });

	// $('.audience_bot').slick({
	// 	'slidesToShow': 1,
	// 	'arrows': false,
	// 	'dots': true,
	// 	'responsive': [
	// 		{
	// 		'breakpoint': 360,
	// 		'settings': {
	// 			'slidesToShow': 1
	// 			}
	// 		}
	// 	],
	// });

	$('.vidhuky').slick({
		'slidesToShow': 2,
		'arrows': false,
		'dots': true,
		'responsive': [
			{
			'breakpoint': 1315,
			'settings': {
				'slidesToShow': 1
				}
			}
		],
	});

	$('.video_vidhuky').slick({
		'slidesToShow': 3,
		'arrows': false,
		'dots': true,
		'responsive': [
			{
			'breakpoint': 1315,
			'settings': {
				'slidesToShow': 1
				}
			}
		],
	});

	$('.case_study_slider').slick({
		'slidesToShow': 1,
		'arrows': false,
		'dots': true,
		// 'responsive': [
		// 	{
		// 	'breakpoint': 1315,
		// 	'settings': {
		// 		'slidesToShow': 1
		// 		}
		// 	}
		// ],
	});
})