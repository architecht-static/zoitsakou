function setCookies(name, value, expiresDays) {
    var exdate=new Date()
    exdate.setDate(exdate.getDate()+expiresDays);
    document.cookie = name+ "=" +escape(value)+";path=/"+((expiresDays==null) ? "" : ";expires="+exdate.toGMTString())
}

$(function(){
    $('#cookies-agree').on('click', function(){
        setCookies('eucookielaw','on',30);
        $('#cookie-notice').remove();
    });
})
