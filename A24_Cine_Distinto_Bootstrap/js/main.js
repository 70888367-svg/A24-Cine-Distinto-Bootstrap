
$(function(){
  if($('.movie-slider').length){$('.movie-slider').bxSlider({auto:true,pause:4500,controls:true, pager:true, adaptiveHeight:false, mode:'fade'});}
  if($('#contactForm').length){
    $('#contactForm').on('submit',function(e){
      e.preventDefault();
      if(!this.checkValidity()){this.classList.add('was-validated');return;}
      Swal.fire({title:'¡Mensaje recibido!',text:'Gracias por escribir a A24. Esta es una demostración académica del formulario.',icon:'success',confirmButtonColor:'#d8b52a',background:'#11141d',color:'#fff'});
      this.reset();this.classList.remove('was-validated');
    });
  }
  $('.newsletter-form').on('submit',function(e){e.preventDefault();Swal.fire({title:'¡Listo!',text:'Te has suscrito a las novedades de A24 (demo).',icon:'success',confirmButtonColor:'#d8b52a',background:'#11141d',color:'#fff'});this.reset();});
  $('[data-bs-toggle="tooltip"]').tooltip();
});
