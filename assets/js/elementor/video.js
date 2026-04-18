(function($){
	"use strict";
	

	$(window).on('elementor/frontend/init', function () {
		
        elementorFrontend.hooks.addAction('frontend/element_ready/cryptlight_elementor_video.default', function(){
	       
	        $('.ova-video').each( function() {

	        	var that        = $(this);
                var btn_play    = that.find('.overlay-video');
                var id_video    = that.data('id_video');
                var myPlayer    = videojs(id_video);

	        	// btn icon play click
	        	btn_play.on( 'click', function(evt) {
	        		evt.preventDefault();
	        		myPlayer.play();
	        		$(this).css("display", "none");
	       	    });

	        });
	      
        });


   });

})(jQuery);
