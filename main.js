'use strict';
// ハンバーガーーーーーーーーーーーー

{
    const open = document.getElementById('open');
    const close = document.getElementById('close');
    const overlay = document.querySelector('.overlay');

    open.addEventListener('click', () => {
        overlay.classList.add('show');
        open.classList.add('hidde');
    });

    close.addEventListener('click', () => {
        overlay.classList.remove('show');
        open.classList.remove('hidde');
    });
}


{
    function callback(entries) {
        entries.forEach(entry =>{
      
      
          if (!entry.isIntersecting) {
            return;
          }
      
      
      
          entry.target.classList.add("appear");
          
        });
      }
      
      
      const observer = new IntersectionObserver(callback,{
        threshold:0.2,
      });
      
      document.querySelectorAll(".animate").forEach(target => {
        observer.observe(target);
      });
}