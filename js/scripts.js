$(function () {
    // Inicialización de Tooltips y Popovers
    $('[data-toggle="tooltip"]').tooltip();
    $('[data-toggle="popover"]').popover();

    // Script que modifica la velocidad de desplazamiento del Carousel (en milisegundos)
    $('#carouselHoteles').carousel({
        interval: 2500
    });

    // Eventos dinámicos del Modal para modificar el botón que lo activa
    $('#contactoModal').on('show.bs.modal', function (e) {
        console.log('El modal se está abriendo');
        $('#contactoBtn').removeClass('btn-outline-success');
        $('#contactoBtn').addClass('btn-primary');
        $('#contactoBtn').prop('disabled', true);
    });

    $('#contactoModal').on('shown.bs.modal', function (e) {
        console.log('El modal terminó de abrirse');
    });

    $('#contactoModal').on('hide.bs.modal', function (e) {
        console.log('El modal se está ocultando');
    });

    $('#contactoModal').on('hidden.bs.modal', function (e) {
        console.log('El modal terminó de ocultarse');
        $('#contactoBtn').prop('disabled', false);
        $('#contactoBtn').removeClass('btn-primary');
        $('#contactoBtn').addClass('btn-outline-success');
    });
});
