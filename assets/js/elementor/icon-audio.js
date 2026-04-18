(function($){
	"use strict";
	

	$(window).on('elementor/frontend/init', function () {
		
        elementorFrontend.hooks.addAction('frontend/element_ready/cryptlight_elementor_icon_audio.default', function(){
	       
	        $('.ova-icon-audio').each( function() {
	        	var that = $(this);
	        	var ws_container = that.find('.waveform');
	        	var ws_button    = ws_container.find('.controls');

        		var url 		   = that.data('src');
        		var wave_Color 	   = that.data('wave_color');
        		var progress_Color = that.data('progress_color');
                
	        	var wavesurfer   =  WaveSurfer.create({
				    container: ws_container[0],
                    loopSelection: true,
				    waveColor: wave_Color,
				    progressColor: progress_Color,
				    hideScrollbar : true,
				    maxCanvasWidth : 400,
				    barWidth  : 3,
				    barHeight : 2.5,
				    barGap    : 2,
				    barRadius : 2,
				    cursorWidth : 0,
				    height : 30,
				});

                // load source audio
				wavesurfer.load(url);

                // Event click controls button change icon
				ws_button.on('click', function () {
				    wavesurfer.playPause();
		        	$(this).toggleClass( 'pause' );

	                // change icon
		        	if ( $(this).hasClass('pause') ) {
		        		$(this).closest('.waveform').find('i').removeClass('fa-play');
		        		$(this).closest('.waveform').find('i').addClass('fa-pause');
		        	} else {
		        		$(this).closest('.waveform').find('i').removeClass('fa-pause');
		        		$(this).closest('.waveform').find('i').addClass('fa-play');
		        	}
				});

				// Event finishes playing change icon
				wavesurfer.on('finish', function () {
	                // change icon
	        		ws_button.closest('.waveform').find('i').removeClass('fa-pause');
	        		ws_button.closest('.waveform').find('i').addClass('fa-play');
	        		ws_button.removeClass('pause');
				});

	        });
        });
   });

})(jQuery);
