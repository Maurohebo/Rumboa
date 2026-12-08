function toggleFaq(el){
  el.parentElement.classList.toggle('open');
}

function slide(dir){
  var track = document.getElementById('track');
  track.scrollBy({ left: dir * 320, behavior: 'smooth' });
}
