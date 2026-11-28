(function(){
var b=document.querySelector('.burger'),m=document.getElementById('menu');
if(b&&m){b.addEventListener('click',function(){var o=m.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');b.setAttribute('aria-label',o?'Close menu':'Open menu');document.documentElement.style.overflow=o?'hidden':'';});}
var drops=document.querySelectorAll('.has-drop>.droplink');
for(var i=0;i<drops.length;i++){(function(a){a.addEventListener('click',function(e){if(window.matchMedia('(max-width:900px)').matches){var li=a.parentNode;if(!li.classList.contains('open')){e.preventDefault();li.classList.add('open');}}});})(drops[i]);}
})();
