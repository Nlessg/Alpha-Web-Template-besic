/* <!-- ====== video ====== --> */
const trailerBtn = document.querySelector(".trailer");
const modal = document.querySelector(".video-modal");
const closeBtn = document.querySelector(".close-video");
const video = document.querySelector(".game-video");

trailerBtn.addEventListener("click", () => {
    modal.style.display = "flex";
    video.play();
});

closeBtn.addEventListener("click", () => {
    modal.style.display = "none";
    video.pause();
    video.currentTime = 0;
});

// กดพื้นหลังเพื่อปิด
modal.addEventListener("click", (e) => {
    if(e.target === modal){
        modal.style.display = "none";
        video.pause();
        // video.currentTime = 0;
    }
});


/* <!-- ====== slideshow ====== --> */
let slideIndex = 1;
showSlides(slideIndex);

function plusSlides(n) {
  showSlides(slideIndex += n);
}

function currentSlide(n) {
  showSlides(slideIndex = n);
}

function showSlides(n) {
  let i;
  let slides = document.getElementsByClassName("mySlides");
  let dots = document.getElementsByClassName("dot");
  if (n > slides.length) {slideIndex = 1}
  if (n < 1) {slideIndex = slides.length}
  for (i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }
  for (i = 0; i < dots.length; i++) {
    dots[i].className = dots[i].className.replace(" active", "");
  }
  slides[slideIndex-1].style.display = "block";
  dots[slideIndex-1].className += " active";
}


// data monsters
const monsters = [
  
  // new monsters
  {
    name: "Velkhana",
    desc: "An elder dragon said to freeze all in its path. According to legend, it can control the cold, and use its freezing breath to conjure massive spires of ice out of nowhere.",
    img: "by-type/new-monsters/New-folder/Velkhana.webp"
  },
  
  {
    name: "Namielle",
    desc: "Namielle is an Elder Dragon that has aspects of manta rays, deep sea fish, and jellyfish. Its massive wings are colored black on top and a light blue on the underside, with stripes of rainbow luminescence that pulses constantly.",
    img: "by-type/new-monsters/New-folder/namielle.jpg"
  },
  
  {
    name: "Shara Ishvalda",
    desc: "Shara Ishvalda is a large dragon that has two different forms. It will initially take on an appearance covered in rocks, sand, and other minerals. This gives it a very bulky shape, and its head's appearance is mostly impossible to make out. Most distinctively, instead of wings, it has adapted its appendages into a four-fingered hand-like structure.",
    img: "by-type/new-monsters/New-folder/Shalaisvalda.jpg"
  },

  // comeback mosnters
  {
    name: "Rajang",
    desc: "Rajang strongly resembles the Blangonga, a large ape-like beast in appearance and movement. It even borrows some attacks from the Blangonga. However, notable differences include Rajang's broader muscles, large horns",
    img: "by-type/comeback-monsters/New-folder/rajang.jpg"
  },

  {
    name: "Yian Garuga",
    desc:  "Yian Garuga has is largely grey and purple in colour, possessing large defensive spikes, and an extremely tough shell. Its beak is sharp and jagged, and it possesses a silver mane around the edge of its face.",
    img: "by-type/comeback-monsters/New-folder/yian_garuga.jpg"
  },

  {
    name: "Zinogre",
    desc:  "Zinogre is a quadrupedal monster with superficially lupine features. It has highly developed limbs, sharp fangs and claws. Its body is covered in turquoise scales, whitish fur, and tan bony spikes, and it has two prominent horns.",
    img: "by-type/comeback-monsters/New-folder/Zinogre.jpg"
  }
]

const icons = document.querySelectorAll(".monster-icons");

icons.forEach((button, index) => {
  button.addEventListener("click", () => {
    document.getElementById("title-monster").textContent = monsters[index].name;
    document.getElementById("desc").textContent = monsters[index].desc;
    document.querySelector("#middle-monster img").src = monsters[index].img;
  });
});

