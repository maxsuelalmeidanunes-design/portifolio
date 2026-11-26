document.addEventListener("DOMContentLoaded", () => {
  /* ---------- Ano no rodapé ---------- */
  document.getElementById("year").textContent = new Date().getFullYear();

  /* ---------- Menu hambúrguer ---------- */
  const toggle = document.getElementById("menuToggle");
  const nav = document.getElementById("navMenu");

  const setMenu = (open) => {
    nav.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
  };

  toggle.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
  nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });
  window.addEventListener("resize", () => { if (window.innerWidth > 720) setMenu(false); });

  /* ---------- Destaque do link da seção atual ---------- */
  const links = [...nav.querySelectorAll("a")];
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        links.forEach((l) => l.classList.toggle("active", l.getAttribute("href") === "#" + entry.target.id));
      }
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  document.querySelectorAll("main section[id]").forEach((s) => observer.observe(s));

  /* ---------- Esconde imagens que ainda não existem (mostra o espaço reservado) ---------- */
  document.querySelectorAll(".avatar img, .card__media img").forEach((img) => {
    const hide = () => { img.style.display = "none"; };
    img.addEventListener("error", hide);
    if (img.complete && img.naturalWidth === 0) hide();
  });

  /* ---------- Formulário ---------- */
  const form = document.getElementById("contactForm");
  const emailInput = document.getElementById("email");
  const phoneInput = document.getElementById("phone");
  const messageInput = document.getElementById("message");
  const success = document.getElementById("formSuccess");

  // Máscara de telefone brasileiro: (00) 0000-0000 ou (00) 00000-0000
  phoneInput.addEventListener("input", () => {
    const d = phoneInput.value.replace(/\D/g, "").slice(0, 11);
    let out = d;
    if (d.length > 10) out = d.replace(/^(\d{2})(\d{5})(\d{0,4}).*/, "($1) $2-$3");
    else if (d.length > 6) out = d.replace(/^(\d{2})(\d{4})(\d{0,4}).*/, "($1) $2-$3");
    else if (d.length > 2) out = d.replace(/^(\d{2})(\d{0,5}).*/, "($1) $2");
    else if (d.length > 0) out = "(" + d;
    phoneInput.value = out;
  });

  const rules = [
    { input: emailInput, error: "emailError", test: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v), msg: "Informe um e-mail válido, como nome@exemplo.com." },
    { input: phoneInput, error: "phoneError", test: (v) => /^\(\d{2}\) \d{4,5}-\d{4}$/.test(v), msg: "Informe o telefone com DDD, como (61) 91234-5678." },
    { input: messageInput, error: "messageError", test: (v) => v.trim().length >= 10, msg: "Escreva uma mensagem com pelo menos 10 caracteres." },
  ];

  const check = ({ input, error, test, msg }) => {
    const ok = test(input.value.trim());
    input.closest(".field").classList.toggle("invalid", !ok);
    input.setAttribute("aria-invalid", String(!ok));
    document.getElementById(error).textContent = ok ? "" : msg;
    return ok;
  };

  rules.forEach((r) => r.input.addEventListener("blur", () => check(r)));
  rules.forEach((r) => r.input.addEventListener("input", () => {
    if (r.input.closest(".field").classList.contains("invalid")) check(r);
  }));

  form.addEventListener("submit", (e) => {
    e.preventDefault(); // evita recarregar a página
    success.hidden = true;

    const results = rules.map(check);
    if (results.includes(false)) {
      rules[results.indexOf(false)].input.focus();
      return;
    }

    /* Aqui você pode enviar os dados a um serviço (Formspree, EmailJS, sua API...):
       fetch("URL_DO_SERVICO", { method: "POST", body: new FormData(form) }) */

    success.textContent = "Mensagem enviada! Obrigado pelo contato, responderei em breve.";
    success.hidden = false;
    form.reset();
    setTimeout(() => { success.hidden = true; }, 8000);
  });
});
