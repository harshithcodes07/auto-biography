document.getElementById('f').addEventListener('submit',function(ev){
  ev.preventDefault();
  var n=document.getElementById('n').value.trim();
  document.getElementById('msg').textContent='Thanks '+n+'! (Demo only: message not sent.)';
  this.reset();
});
