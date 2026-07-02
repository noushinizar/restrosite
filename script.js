const observer=new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

},{threshold:.2});

document.querySelectorAll(".fade").forEach(el=>observer.observe(el));

document.getElementById("booking").addEventListener("submit",function(e){

e.preventDefault();

alert("🍽️ Thank you! Your reservation request has been received.");

this.reset();

});
