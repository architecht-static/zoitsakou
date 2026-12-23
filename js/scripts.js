$(function(){
	$(window).on('message', function (e) {
		if(e.originalEvent.data == 'hide logo') {
			$('#logo').hide();
			$('#fourty').hide();
			$('#footer>nav>a>img').hide();
		}
	})
	window.parent.postMessage('loaded', '*');
	$( "#contact" ).on( "accordionactivate", function( event, ui ) {
		if (ui.newPanel[0].id == 'ui-id-4') $('.captcha a').click();
	} );
	$(window).on('load', function () {
		$('body.exclusive3 .notes a').click();
	});
	$(window).on('load', function(){
		extraMaps();
	});
});

function extraMaps() {
	if(typeof google == 'undefined') {
		window.setTimeout(extraMaps, 1000);
		return;
	}
	if($('.extra-map-holder').length > 0) {
		$('.extra-map-holder').each(function(i, k){
			var mapOptions = {
				zoom: 13,
				center: new google.maps.LatLng($(this).data('lat'), $(this).data('lng')),
				mapTypeId: google.maps.MapTypeId.ROADMAP
			}
			var map = new google.maps.Map($(this)[0], mapOptions);
			var marker = new google.maps.Marker({
				position: new google.maps.LatLng($(this).data('lat'), $(this).data('lng'))
			});
			marker.infowindow = new google.maps.InfoWindow({
				content: "<strong>"+merchant.eponymia+"</strong><br />"+$(this).data('address')+"<br />"+trans.tel+" " + $(this).data('phone')
			});
			marker.infowindow.isShown = false;
			marker.setMap(map);
			google.maps.event.addListener(marker, 'click', function() {
				if( this.infowindow.isShown ) {
					this.infowindow.close();
				} else {
					this.infowindow.open(map, this);
				}
				this.infowindow.isShown = ! this.infowindow.isShown;
			});
			google.maps.event.addListener(marker.infowindow, 'closeclick', function() {
				this.isShown = false;
			});
		});
	}
}

$(function(){
	$('.ad').each(function(){
		if($(this).data('width')) $(this).css('width', $(this).data('width')+'px');
		if($(this).data('height')) $(this).css('height', $(this).data('height')+'px');
		if($(this).data('marginleft')) $(this).css('margin-left', $(this).data('marginleft')+'px');
		if($(this).data('margintop')) $(this).css('margin-top', $(this).data('margintop')+'px');
	});
});