// Chargement dynamique des sites depuis le fichier JSON
fetch("assets/js/sites.json")
  .then(response => response.json())
  .then(data => {
    const container = document.getElementById("sites-container");
    container.innerHTML = ""; // Nettoyer le message initial

    // Fonction pour générer un bloc HTML pour chaque catégorie
    const createCategory = (title, sites) => {
      const section = document.createElement("div");
      section.classList.add("site-category");

      const heading = document.createElement("h3");
      heading.textContent = title;
      section.appendChild(heading);

      sites.forEach(site => {
        const article = document.createElement("article");
        article.classList.add("project");

        const h4 = document.createElement("h4");
        h4.textContent = site.title;
        article.appendChild(h4);

        const p = document.createElement("p");
        p.textContent = site.description;
        article.appendChild(p);

        if (site.url) {
          const viewLink = document.createElement("a");
          viewLink.href = site.url;
          viewLink.target = "_blank";
          viewLink.textContent = "Voir le site";
          article.appendChild(viewLink);
        }

        if (site.source) {
          const codeLink = document.createElement("a");
          codeLink.href = site.source;
          codeLink.target = "_blank";
          codeLink.textContent = "Code source";
          article.appendChild(codeLink);
        }

        section.appendChild(article);
      });

      container.appendChild(section);
    };

    createCategory("🟢 Sites créés", data.created);
    createCategory("⚙️ Projets à venir", data.upcoming);
  })
  .catch(error => {
    document.getElementById("sites-container").innerHTML =
      "<p>Erreur de chargement des projets.</p>";
    console.error("Erreur de chargement du JSON :", error);
  });
