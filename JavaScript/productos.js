$(document).ready(function () {
    // menu
    $("#menuToggle").on("click", function () {
        $("#navLinks").toggleClass("active");
    });

    // categoria
    $(".btn-filtro").on("click", function () {

        // Actualizar botón activo
        $(".btn-filtro").removeClass("active");
        $(this).addClass("active"); 

        var categoria = $(this).data("categoria");

        if (categoria === "todo") {
            // Mostrar todas las cards con animación
            $(".card").each(function (index) {
                var $card = $(this);
                $card.removeClass("animate-in");
                setTimeout(function () {
                    $card.show().addClass("animate-in");
                }, index * 40);
            });
        } else {
            // Ocultar todas primero
            $(".card").hide().removeClass("animate-in");

            // Mostrar solo las de la categoría seleccionada con animación escalonada
            $(".card[data-categoria='" + categoria + "']").each(function (index) {
                var $card = $(this);
                setTimeout(function () {
                    $card.show().addClass("animate-in");
                }, index * 60);
            });
        }
    });

});
