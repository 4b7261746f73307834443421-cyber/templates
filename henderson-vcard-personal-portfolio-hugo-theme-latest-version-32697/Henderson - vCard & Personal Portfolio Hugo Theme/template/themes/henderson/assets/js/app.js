/*
*	Henderson - vCard & Personal Portfolio Hugo Theme
*	Version: 1.0.0
*	Author: Mountain-Themes
*	Author URL: https://themeforest.net/user/mountain-themes
*	Henderson © 2022. Design & Coded by Mountain-Themes.
*/

/* TABLE OF CONTENTS
	1. General
	2. Page Loader
	3. Mobile Menu
	4. Slider Profile
	5. Blog grid
	6. AJAX Load more
	7. Portfolio
	8. Contact form
	9. Google map
*/

jQuery.noConflict()(function($) {

	'use strict'; 
  
	 var isMobile = {
		Android: function() {
		  return navigator.userAgent.match(/Android/i);
		},
		BlackBerry: function() {
		  return navigator.userAgent.match(/BlackBerry/i);
		},
		iPhone: function() {
		  return navigator.userAgent.match(/iPhone/i);
		},
		iPad: function() {
		  return navigator.userAgent.match(/iPad/i);
		},
		iPod: function() {
		  return navigator.userAgent.match(/iPod/i);
		},
		iOS: function() {
		  return navigator.userAgent.match(/iPhone|iPad|iPod/i);
		},
		Opera: function() {
		  return navigator.userAgent.match(/Opera Mini/i);
		},
		Windows: function() {
		  return navigator.userAgent.match(/IEMobile/i);
		},
		any: function() {
		  return (isMobile.Android() || isMobile.BlackBerry() || isMobile.iOS() || isMobile.Opera() || isMobile.Windows());
		}
	  };
	  
	  mt_general();
	  mt_page_loader();
	  mt_mobile_menu();
	  mt_slider();
	  mt_blogGrid();
	  mt_ajax_load_more();
	  mt_portfolio();
	  mt_contact_form ();
	  mt_google_map();


/* ================================= */
/* :::::::::: 1. General ::::::::::: */
/* ================================= */

function mt_general() {

	  var sliderContent = $('.slider-wrapper'),
		  about = sliderContent.find('.slider-navigation').find('#about');
		  sliderContent.find('.slider-navigation').find('li:first').toggleClass("selected"),
		  
      
	  // Start skillbar
      about.one('click', function(){
        $('.skillbar').skillBars({
          from: 0,
          speed: 3000, 
          interval: 100,
          decimals: 0,
        });
		$('.timer .number').countTo();
      });
} 	  

	  
/* ================================= */
/* :::::::: 2. Page Loader ::::::::: */
/* ================================= */

	function mt_page_loader() {
		$(".loader-icon").delay(500).fadeOut();
		$(".page-loader").delay(700).fadeOut("slow");
		
	} 

/* ==================================== */
/* ::::::::: 3. Mobile Menu ::::::::::: */
/* ==================================== */	

	function mt_mobile_menu() {
		$(".icon-mobile-trigger").on("click", function() {
			$(this).toggleClass("active");
			$(".navigation").toggleClass("menu-mobile");
			$(".return-navigation").toggleClass("menu-mobile");
		});

	}


/* ==================================== */
/* ::::::: 4. Slider Profile :::::::::: */
/* ==================================== */

	function mt_slider() {
	
		const swiper = new Swiper('.slider-left', {
			speed: 900,
			loop: true,
			effect: 'fade',
			centeredSlides: true,
			autoplay: 2500,
			simulateTouch: false,
		});

	}



/* ==================================== */
/* :::::::::: 5. Blog grid :::::::::::: */
/* ==================================== */

	function mt_blogGrid() {

		// Blog Grid
		var element = $('.blogContainer');
		element.imagesLoaded().done(function() {
		  element.isotope({
			itemSelector: 'article',
			masonry: {
			  columnWidth: 'article',
			  gutter: '.gutter-sizer'
			},
			percentPosition: true
		  });
		});
		$(window).on('resize', function() {
		  element.isotope();
		}).trigger('resize');
		
	}


/* ==================================== */
/* :::::::: 6. AJAX Load more ::::::::: */
/* ==================================== */

	function mt_ajax_load_more() {

		var loadMoreButton = $('.load-more-trigger'),
			postsContainer = $('.ajaxContainer'),
			startPage = parseInt(loadMoreButton.attr('data-page')) + 1,
			maxPages = parseInt(loadMoreButton.attr('data-pages')),
			nextPageUrl = loadMoreButton.attr('data-next');

	
		loadMoreButton.on('click', function(e) {
			e.preventDefault();

			if(nextPageUrl == null){
				return;
			}

			var t = $(this);
			
			if(!$(this).hasClass('disabled')){
				t.addClass('loaded');
			}

			if(startPage <= maxPages) {

				$.ajax({
					url: nextPageUrl,
					dataType: 'html',
					success: function(data) {
						var k = $(data),
						g = k.find('article');

						if(g.length > 0) {

							g.imagesLoaded(function() {

								if(postsContainer.hasClass('isotope')){
									postsContainer.append(g).isotope('appended', g).isotope('layout');
								} else {
									postsContainer.append(g);
								}

							});

							t.removeClass('loaded');

						} else {
	
							t.removeClass('loaded');
	
							// No Posts
							t.find('span:not(.fa-spin)').text("No More Posts").end().addClass('disabled');
	
						}

						startPage++;
						nextPageUrl = nextPageUrl.replace(/\/page\/[0-9]+/, '/page/' + startPage);

						
						if(startPage <= maxPages) {

							t.removeClass('loaded');

						} else {
								
							t.removeClass('loaded');

							// No Posts
							t.find('span:not(.fa-spin)').text("No More Posts").end().addClass('disabled');

						}

					},
					error: function(jqXHR, textStatus, errorThrown) {
						console.log(jqXHR + ' :: ' + textStatus + ' :: ' + errorThrown);
					}
				})

			}
		});

	}


/* ==================================== */
/* ::::::::: 7. Portfolio ::::::::::::: */
/* ==================================== */

	function mt_portfolio() {

	$('#grid-portfolio').cubeportfolio({
		filters: '.portfolioFilter',
		layoutMode: 'masonry',
		sortByDimension: true,
		mediaQueries: [{
			width: 1500,
			cols: 4,
		}, {
			width: 1100,
			cols: 3,
		}, {
			width: 800,
			cols: 3,
		}, {
			width: 480,
			cols: 3,
		}, {
			width: 320,
			cols: 2,
		}],
		defaultFilter: '*',
		animationType: 'quicksand',
		gapHorizontal: 5,
		gapVertical: 5,
		gridAdjustment: 'responsive',
		caption: 'zoom',
		displayType: 'sequentially',
		displayTypeSpeed: 100,
		
		});

		Fancybox.bind('[data-fancybox="gallery"]', {
			Thumbs: {
			  Carousel: {
				fill: false,
				center: true,
			  },
			},
		});

	}


/* ================================= */
/* ::::::: 8. Contact form ::::::::: */
/* ================================= */

function mt_contact_form() {
	
		// validate and process form here 
		$("#contact-form").validate({

			rules: {

				name: {
					required: true,
				},

				email: {
					required: true,
					email: true,
				},

				msg: {
					required: true,
				},
			},

			messages: {

				name: {
					required: "<i class='fa fa-exclamation-triangle name'></i>",
				},

				email: {
					required: "<i class='fa fa-exclamation-triangle email'></i>",
					email: "<i class='fa fa-exclamation-triangle email'></i>",
				},

				msg: {
					required: "<i class='fa fa-exclamation-triangle message'></i>",
				},

			},

		});

}


/* ================================= */
/* ::::::::: 9. Google Map ::::::::: */
/* ================================= */

function mt_google_map() {

	if ($('#google-container').length) {

		//set your google maps parameters
		var latitude = latitudeG,
			longitude = longitudeG,
			map_zoom = mapZoomG;

		//google map custom marker icon - .png fallback for IE11
		var is_internetExplorer11 = navigator.userAgent.toLowerCase().indexOf('trident') > -1;
		var marker_url = (is_internetExplorer11) ? iconLocation : iconLocation;

		//define the basic color of your map, plus a value for saturation and brightness
		var main_color = colorMap,
			saturation_value = -20,
			brightness_value = 5;

		//we define here the style of the map
		var style = [{
				//set saturation for the labels on the map
				elementType: "labels",
				stylers: [{
					saturation: saturation_value
				}, ]
			}, { //poi stands for point of interest - don't show these lables on the map 
				featureType: "poi",
				elementType: "labels",
				stylers: [{
					visibility: "off"
				}, ]
			}, {
				//don't show highways lables on the map
				featureType: 'road.highway',
				elementType: 'labels',
				stylers: [{
					visibility: "off"
				}, ]
			}, {
				//don't show local road lables on the map
				featureType: "road.local",
				elementType: "labels.icon",
				stylers: [{
					visibility: "off"
				}, ]
			}, {
				//don't show arterial road lables on the map
				featureType: "road.arterial",
				elementType: "labels.icon",
				stylers: [{
					visibility: "off"
				}, ]
			}, {
				//don't show road lables on the map
				featureType: "road",
				elementType: "geometry.stroke",
				stylers: [{
					visibility: "off"
				}, ]
			},
			//style different elements on the map
			{
				featureType: "transit",
				elementType: "geometry.fill",
				stylers: [{
					hue: main_color
				}, {
					visibility: "on"
				}, {
					lightness: brightness_value
				}, {
					saturation: saturation_value
				}, ]
			}, {
				featureType: "poi",
				elementType: "geometry.fill",
				stylers: [{
					hue: main_color
				}, {
					visibility: "on"
				}, {
					lightness: brightness_value
				}, {
					saturation: saturation_value
				}, ]
			}, {
				featureType: "poi.government",
				elementType: "geometry.fill",
				stylers: [{
					hue: main_color
				}, {
					visibility: "on"
				}, {
					lightness: brightness_value
				}, {
					saturation: saturation_value
				}, ]
			}, {
				featureType: "poi.attraction",
				elementType: "geometry.fill",
				stylers: [{
					hue: main_color
				}, {
					visibility: "on"
				}, {
					lightness: brightness_value
				}, {
					saturation: saturation_value
				}, ]
			}, {
				featureType: "poi.business",
				elementType: "geometry.fill",
				stylers: [{
					hue: main_color
				}, {
					visibility: "on"
				}, {
					lightness: brightness_value
				}, {
					saturation: saturation_value
				}, ]
			}, {
				featureType: "transit",
				elementType: "geometry.fill",
				stylers: [{
					hue: main_color
				}, {
					visibility: "on"
				}, {
					lightness: brightness_value
				}, {
					saturation: saturation_value
				}, ]
			}, {
				featureType: "transit.station",
				elementType: "geometry.fill",
				stylers: [{
					hue: main_color
				}, {
					visibility: "on"
				}, {
					lightness: brightness_value
				}, {
					saturation: saturation_value
				}, ]
			}, {
				featureType: "landscape",
				stylers: [{
					hue: main_color
				}, {
					visibility: "on"
				}, {
					lightness: brightness_value
				}, {
					saturation: saturation_value
				}, ]

			}, {
				featureType: "road",
				elementType: "geometry.fill",
				stylers: [{
					hue: main_color
				}, {
					visibility: "on"
				}, {
					lightness: brightness_value
				}, {
					saturation: saturation_value
				}, ]
			}, {
				featureType: "road.highway",
				elementType: "geometry.fill",
				stylers: [{
					hue: main_color
				}, {
					visibility: "on"
				}, {
					lightness: brightness_value
				}, {
					saturation: saturation_value
				}, ]
			}, {
				featureType: "water",
				elementType: "geometry",
				stylers: [{
					hue: main_color
				}, {
					visibility: "on"
				}, {
					lightness: brightness_value
				}, {
					saturation: saturation_value
				}, ]
			}
		];

		//set google map options
		var map_options = {
				center: new google.maps.LatLng(latitude, longitude),
				zoom: map_zoom,
				panControl: false,
				zoomControl: false,
				mapTypeControl: false,
				streetViewControl: false,
				mapTypeId: google.maps.MapTypeId.ROADMAP,
				scrollwheel: false,
				styles: style,
			}
			//inizialize the map
		var map = new google.maps.Map(document.getElementById('google-container'), map_options);
		//add a custom marker to the map        

		var infowindow = new google.maps.InfoWindow({
			content: contentString,
			maxWidth: 300,
	  
		});


		var marker = new google.maps.Marker({
			position: new google.maps.LatLng(latitude, longitude),
			map: map,
			title: titleIconLocation,
			visible: true,
			icon: marker_url,
		});

		infowindow.open(map,marker);

		google.maps.event.addListener(marker, 'click', function() {
		   infowindow.open(map,marker);
		 });

		google.maps.event.addDomListener(window, "resize", function() {
			var center = map.getCenter();
			google.maps.event.trigger(map, "resize");
			map.setCenter(center);
		});

		//add custom buttons for the zoom-in/zoom-out on the map
		function CustomZoomControl(controlDiv, map) {
			//grap the zoom elements from the DOM and insert them in the map 
			var controlUIzoomIn = document.getElementById('zoom-in'),
				controlUIzoomOut = document.getElementById('zoom-out');
			controlDiv.appendChild(controlUIzoomIn);
			controlDiv.appendChild(controlUIzoomOut);

			// Setup the click event listeners and zoom-in or out according to the clicked element
			google.maps.event.addDomListener(controlUIzoomIn, 'click', function() {
				map.setZoom(map.getZoom() + 1)
			});
			google.maps.event.addDomListener(controlUIzoomOut, 'click', function() {
				map.setZoom(map.getZoom() - 1)
			});
		}

		var zoomControlDiv = document.createElement('div');
		var zoomControl = new CustomZoomControl(zoomControlDiv, map);

		//insert the zoom div on the top left of the map
		map.controls[google.maps.ControlPosition.LEFT_TOP].push(zoomControlDiv);

	}

}

});
