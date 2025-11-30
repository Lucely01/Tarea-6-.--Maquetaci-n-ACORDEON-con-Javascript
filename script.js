$(".acordeon-titulo").click(function () {
    var t = $(this);
    var tp = t.next(".acordeon-contenido");

    if (tp.is(":visible")) {
        tp.slideUp();
        t.removeClass("activo");
        t.find(".acordeon-icono i")
            .removeClass("fa-minus")
            .addClass("fa-plus");
    } else {

        $(".acordeon-contenido:visible").slideUp();
        $(".acordeon-titulo").removeClass("activo");
        $(".acordeon-icono i")
            .removeClass("fa-minus")
            .addClass("fa-plus");

        tp.slideDown();
        t.addClass("activo");
        t.find(".acordeon-icono i")
            .removeClass("fa-plus")
            .addClass("fa-minus");
    }
});

