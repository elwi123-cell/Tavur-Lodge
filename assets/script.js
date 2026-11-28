
document.addEventListener('DOMContentLoaded',()=>{
 const toggle=document.querySelector('.menu-toggle'),nav=document.querySelector('.navlinks');
 if(toggle&&nav){toggle.addEventListener('click',()=>{const isOpen=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(isOpen));});}
 document.querySelectorAll('.navgroup').forEach(group=>{group.addEventListener('toggle',()=>{if(group.open)document.querySelectorAll('.navgroup').forEach(other=>{if(other!==group)other.open=false;});});});
 const year=document.getElementById('year');if(year)year.textContent=new Date().getFullYear();
});
