// Estilo Livre — interações e lógica da página

document.addEventListener("DOMContentLoaded", () => {
  const navbar = document.querySelector(".site-navbar");
  const navLinks = document.querySelectorAll('.navbar-nav .nav-link[href^="#"]');
  const sections = document.querySelectorAll("main section[id], main header[id]");
  const form = document.querySelector(".contact-form");
  const menu = document.querySelector("#menuPrincipal");

  // Muda levemente o fundo da navegação ao rolar a página.
  const updateNavbar = () => {
    if (!navbar) return;
    navbar.classList.toggle("navbar-scrolled", window.scrollY > 30);
  };
  updateNavbar();
  window.addEventListener("scroll", updateNavbar, { passive: true });

  // Fecha o menu mobile após clicar em um link.
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (menu && menu.classList.contains("show") && window.bootstrap) {
        bootstrap.Collapse.getOrCreateInstance(menu).hide();
      }
    });
  });

  // Marca no menu a seção que está visível na tela.
  if ("IntersectionObserver" in window && sections.length) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const currentId = `#${entry.target.id}`;
        navLinks.forEach((link) => {
          const isCurrent = link.getAttribute("href") === currentId;
          link.classList.toggle("active", isCurrent);
          if (isCurrent) link.setAttribute("aria-current", "page");
          else link.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-35% 0px -55% 0px" });

    sections.forEach((section) => observer.observe(section));
  }

  // Validação e confirmação demonstrativa do formulário.
  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();

      if (!form.checkValidity()) {
        event.stopPropagation();
        form.classList.add("was-validated");
        const firstInvalid = form.querySelector(":invalid");
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      const nome = form.querySelector("#nome").value.trim();
      const email = form.querySelector("#email").value.trim();
      const mensagem = form.querySelector("#mensagem").value.trim();

      if (!nome || !email || !mensagem) {
        form.classList.add("was-validated");
        return;
      }

      // Como não existe backend, os dados não são enviados para um servidor.
      const feedback = document.querySelector("#formFeedback");
      if (feedback) {
        feedback.textContent = `Obrigado, ${nome}! Sua mensagem foi validada. Esta demonstração ainda não envia e-mails.`;
        feedback.classList.remove("d-none", "alert-danger");
        feedback.classList.add("alert", "alert-success");
        feedback.setAttribute("role", "status");
      }

      form.reset();
      form.classList.remove("was-validated");
    });
  }

  // Atualiza automaticamente o ano do rodapé.
  const year = document.querySelector("#currentYear");
  if (year) year.textContent = new Date().getFullYear();
});
