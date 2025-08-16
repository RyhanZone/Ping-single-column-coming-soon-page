let input = document.getElementById('input');
let pra = document.getElementById('rong');
let btn = document.getElementById('button');
let parent = document.getElementsByClassName('parent')[0];
let parent2 = document.getElementsByClassName('parent2')[0];

btn.addEventListener('click' , function(){
    const emailvalidation = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

     if (!emailvalidation.test(input.value)) {
        pra.style.display = 'flex';
        return;
    }
    parent.style.display = 'none';
    parent2.style.display = 'flex';
});