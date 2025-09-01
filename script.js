document.addEventListener("DOMContentLoaded", () => {
        // Animação de fade-in 
        const fadeIns = document.querySelectorAll(".fade-in");
        const observer = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
              }
            });
          },
          { threshold: 0.2 }
        );
        fadeIns.forEach((element) => observer.observe(element));

        const moreInfoBtn = document.getElementById("moreInfoBtn");
        const moreInfoText = document.querySelector(".more-info");
        moreInfoBtn.addEventListener("click", () => {
          if (moreInfoText.classList.contains("visible")) {
            moreInfoText.classList.remove("visible");
            moreInfoBtn.textContent = "Saber mais";
          } else {
            moreInfoText.classList.add("visible");
            moreInfoBtn.textContent = "Ver menos";
          }
        });

        const form = document.getElementById("contactForm");
        form.addEventListener("submit", (e) => {
          e.preventDefault();
          alert("Formulário enviado com sucesso!");
          form.reset();
        });
      });