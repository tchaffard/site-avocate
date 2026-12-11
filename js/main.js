/* =========================================================
   Comportements du site
   1. En-tête : toujours visible, fond plein une fois la photo d'accueil passée
   2. Menu plein écran sur téléphone
   3. Apparition des blocs et des photos au fil du défilement
   4. Accueil : diaporama en fondu + texte qui s'efface en descendant
   5. Serment : les mots s'allument un à un
   6. Bouton « haut de page », lien actif du menu, année
   7. Envoi du formulaire de contact par e-mail (FormSubmit)
   ========================================================= */

const racine = document.documentElement;
const reduireAnimations = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const entete = document.getElementById("entete");
const accueil = document.getElementById("accueil");
const hautDePage = document.querySelector(".haut-de-page");

/* ---------- 2. Menu plein écran (téléphone) ---------- */
const boutonMenu = document.querySelector(".bouton-menu");
const menuMobile = document.getElementById("menu-mobile");

function ouvrirMenu(ouvrir) {
  racine.classList.toggle("menu-ouvert", ouvrir);
  boutonMenu.setAttribute("aria-expanded", String(ouvrir));
  document.body.style.overflow = ouvrir ? "hidden" : "";
}
if (boutonMenu && menuMobile) {
  boutonMenu.addEventListener("click", () => ouvrirMenu(!racine.classList.contains("menu-ouvert")));
  menuMobile.querySelectorAll("a").forEach((lien) => lien.addEventListener("click", () => ouvrirMenu(false)));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") ouvrirMenu(false); });
}

/* ---------- 3. Apparitions au défilement ---------- */
const aApparaitre = document.querySelectorAll("[data-apparition]");
if ("IntersectionObserver" in window && !reduireAnimations) {
  const observateur = new IntersectionObserver((entrees) => {
    entrees.forEach((entree) => {
      if (entree.isIntersecting) {
        const el = entree.target;
        el.classList.add("vu");
        observateur.unobserve(el);
        // une fois l'apparition terminée, l'élément réagit sans délai (survol des cases)
        const delai = parseInt(getComputedStyle(el).getPropertyValue("--delai"), 10) || 0;
        setTimeout(() => el.classList.add("fini"), 1100 + delai);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
  aApparaitre.forEach((el) => observateur.observe(el));
} else {
  aApparaitre.forEach((el) => el.classList.add("vu"));
}

/* ---------- 4. Diaporama de l'accueil ---------- */
const DUREE_DIAPO = 6500; // en millisecondes
const legende = document.getElementById("diapo-legende");
const zonePoints = document.querySelector(".diapo-points");
const boutonPause = document.querySelector(".diapo-pause");
let diapos = [...document.querySelectorAll(".diapo")];
let indexDiapo = 0;
let minuterie = null;
let enPause = reduireAnimations;

// Une photo absente ou introuvable est simplement retirée du diaporama
diapos.forEach((diapo) => {
  const img = diapo.querySelector("img");
  const retirer = () => {
    if (diapo.classList.contains("actif") && diapos.length > 1) allerA(1);
    diapo.remove();
    diapos = diapos.filter((d) => d !== diapo);
    construirePoints();
  };
  if (img.complete && img.naturalWidth === 0 && img.getAttribute("src")) retirer();
  else img.addEventListener("error", retirer);
});

function construirePoints() {
  if (!zonePoints) return;
  zonePoints.innerHTML = "";
  diapos.forEach((diapo, i) => {
    const bouton = document.createElement("button");
    bouton.type = "button";
    bouton.setAttribute("aria-label", `Photo ${i + 1} sur ${diapos.length} : ${diapo.dataset.legende || ""}`);
    bouton.appendChild(document.createElement("span"));
    bouton.addEventListener("click", () => { allerA(i - indexDiapo); });
    zonePoints.appendChild(bouton);
  });
  const controles = document.querySelector(".diapo-controles");
  if (controles) controles.hidden = diapos.length < 2;
  indexDiapo = Math.max(0, diapos.findIndex((d) => d.classList.contains("actif")));
  majPoints();
}

function majPoints() {
  if (!zonePoints) return;
  [...zonePoints.children].forEach((bouton, i) => {
    bouton.classList.remove("actif");
    bouton.removeAttribute("aria-current");
    if (i === indexDiapo) {
      void bouton.offsetWidth; // relance l'animation de la barre de progression
      bouton.classList.add("actif");
      bouton.setAttribute("aria-current", "true");
    }
  });
}

function allerA(decalage) {
  if (diapos.length < 2) return;
  diapos[indexDiapo].classList.remove("actif");
  indexDiapo = (indexDiapo + decalage + diapos.length) % diapos.length;
  const diapo = diapos[indexDiapo];
  diapo.classList.add("actif");
  if (legende) {
    legende.classList.add("change");
    setTimeout(() => {
      legende.textContent = diapo.dataset.legende || "";
      legende.classList.remove("change");
    }, 450);
  }
  majPoints();
  programmer();
}

function programmer() {
  clearTimeout(minuterie);
  if (!enPause && !document.hidden && diapos.length > 1) {
    minuterie = setTimeout(() => allerA(1), DUREE_DIAPO);
  }
}

function majPause() {
  if (accueil) accueil.classList.toggle("diaporama-pause", enPause);
  if (boutonPause) {
    boutonPause.setAttribute("aria-pressed", String(enPause));
    boutonPause.setAttribute("aria-label", enPause ? "Relancer le diaporama" : "Mettre le diaporama en pause");
    boutonPause.textContent = enPause ? "▶" : "❙❙";
  }
}

if (diapos.length) {
  accueil.style.setProperty("--duree-diapo", DUREE_DIAPO + "ms");
  construirePoints();
  majPause();
  programmer();
  if (boutonPause) boutonPause.addEventListener("click", () => { enPause = !enPause; majPause(); majPoints(); programmer(); });
  document.addEventListener("visibilitychange", programmer);
}

/* ---------- 5. Serment : découpage en mots ---------- */
const serment = document.querySelector(".serment");
const texteSerment = document.querySelector(".serment-texte");
let motsSerment = [];
if (texteSerment && !reduireAnimations) {
  // les guillemets « » restent collés à leur mot (espace insécable)
  const mots = texteSerment.textContent.trim().split(/\s+/).reduce((liste, mot) => {
    if (liste.length && liste[liste.length - 1] === "«") liste[liste.length - 1] += " " + mot;
    else if (mot === "»" && liste.length) liste[liste.length - 1] += " »";
    else liste.push(mot);
    return liste;
  }, []);
  texteSerment.innerHTML = mots.map((m) => `<span class="mot">${m}</span>`).join(" ");
  motsSerment = [...texteSerment.querySelectorAll(".mot")];
}

/* ---------- 1, 4, 5, 6 : tout ce qui dépend du défilement ---------- */
let enAttente = false;

function auDefilement() {
  const y = window.scrollY;
  const hauteurEcran = window.innerHeight;

  // En-tête : toujours visible (pour garder « Prendre rendez-vous » et le téléphone à portée),
  // transparent sur la photo d'accueil, puis fond lin une fois la photo passée
  if (entete) {
    const seuil = accueil ? accueil.offsetHeight - entete.offsetHeight - 20 : 10;
    entete.classList.toggle("solide", y > seuil);
  }

  // Accueil : le texte s'efface et la photo glisse doucement
  if (accueil && !reduireAnimations) {
    const sortie = Math.min(1, Math.max(0, y / (accueil.offsetHeight * 0.85)));
    accueil.style.setProperty("--sortie", sortie.toFixed(3));
  }

  // Serment : on allume les mots au fur et à mesure
  if (serment && motsSerment.length) {
    const r = serment.getBoundingClientRect();
    if (r.bottom > 0 && r.top < hauteurEcran) {
      const progression = (hauteurEcran * 0.85 - r.top) / (r.height * 0.75);
      const allumes = Math.round(Math.min(1, Math.max(0, progression)) * motsSerment.length);
      motsSerment.forEach((mot, i) => mot.classList.toggle("allume", i < allumes));
    }
  }

  // Bouton « haut de page »
  if (hautDePage) hautDePage.classList.toggle("visible", y > hauteurEcran * 1.2);

  enAttente = false;
}
window.addEventListener("scroll", () => {
  if (!enAttente) { enAttente = true; requestAnimationFrame(auDefilement); }
}, { passive: true });
window.addEventListener("resize", auDefilement);
auDefilement();

/* ---------- Lien actif dans le menu ---------- */
const liensMenu = [...document.querySelectorAll('.menu ul a[href^="#"]')];
if ("IntersectionObserver" in window && liensMenu.length) {
  const observateurMenu = new IntersectionObserver((entrees) => {
    entrees.forEach((entree) => {
      if (!entree.isIntersecting) return;
      liensMenu.forEach((l) => l.classList.toggle("actif", l.getAttribute("href") === "#" + entree.target.id));
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  document.querySelectorAll("main section[id]").forEach((s) => observateurMenu.observe(s));
}

/* ---------- Pages des domaines : rubrique en cours surlignée dans le sommaire ---------- */
const liensSommaire = [...document.querySelectorAll('.sommaire a[href^="#"]')];
if ("IntersectionObserver" in window && liensSommaire.length) {
  const observateurSommaire = new IntersectionObserver((entrees) => {
    entrees.forEach((entree) => {
      if (!entree.isIntersecting) return;
      liensSommaire.forEach((l) => l.classList.toggle("actif", l.getAttribute("href") === "#" + entree.target.id));
    });
  }, { rootMargin: "-35% 0px -55% 0px" });
  document.querySelectorAll(".rubrique[id]").forEach((r) => observateurSommaire.observe(r));
}

/* ---------- Année du pied de page ---------- */
const annee = document.getElementById("annee");
if (annee) annee.textContent = new Date().getFullYear();

/* ---------- 7. Formulaire de contact ----------
   Les messages passent par le service gratuit FormSubmit (formsubmit.co),
   qui les transfère par e-mail à l'adresse indiquée dans « action ». */
const formulaire = document.getElementById("formulaire-contact");
const retour = document.getElementById("message-formulaire");

if (formulaire) {
  formulaire.addEventListener("submit", async (e) => {
    e.preventDefault();
    const bouton = formulaire.querySelector('button[type="submit"]');
    retour.className = "message-formulaire";
    retour.textContent = "Envoi en cours…";
    bouton.disabled = true;

    const donnees = Object.fromEntries(new FormData(formulaire));
    const adresseAjax = formulaire.action.replace("formsubmit.co/", "formsubmit.co/ajax/");

    try {
      const reponse = await fetch(adresseAjax, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(donnees),
      });
      const resultat = await reponse.json().catch(() => ({}));
      if (!reponse.ok || String(resultat.success) !== "true") {
        throw new Error(resultat.message || "Erreur d'envoi");
      }
      formulaire.reset();
      retour.classList.add("ok");
      retour.textContent = "Merci, votre message a bien été envoyé. Je reviens vers vous rapidement.";
    } catch (erreur) {
      retour.classList.add("erreur");
      retour.textContent = /activat/i.test(erreur.message)
        ? "Le formulaire n'est pas encore activé : un e-mail de confirmation a été envoyé à l'adresse du cabinet."
        : "L'envoi n'a pas abouti. Merci de réessayer, ou de m'écrire directement à emilie.viot-coster@avocat.fr.";
    } finally {
      bouton.disabled = false;
    }
  });
}
