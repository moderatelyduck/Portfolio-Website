const githubUser = "moderatelyduck";
const avatarEl = document.getElementById("github-avatar");
const bioEl = document.getElementById("github-bio");
const githubLinkEl = document.getElementById("github-link");
const viewGithubEl = document.getElementById("view-github");
const projectsGrid = document.getElementById("projects-grid");

fetch(`https://api.github.com/users/${githubUser}`)
  .then(res => res.json())
  .then(data => {
    avatarEl.src = data.avatar_url;
    bioEl.textContent = data.bio || "Frontend developer focused on clean code and real-world projects.";
    githubLinkEl.href = data.html_url;
    viewGithubEl.href = data.html_url;
  });

fetch(`https://api.github.com/users/${githubUser}/repos?sort=updated&per_page=6`)
  .then(res => res.json())
  .then(repos => {
    projectsGrid.innerHTML = "";
    repos.forEach(repo => {
      if(repo.name === "js-portfolio") return;
      const card = document.createElement("a");
      card.className = "card";
      card.href = repo.html_url;
      card.target = "_blank";
      card.rel = "noopener";
      card.innerHTML = `<strong>${repo.name}</strong><p class="muted">${repo.description || ""}</p>`;
      projectsGrid.appendChild(card);
    });
  });

document.getElementById("contact-fallback").addEventListener("click", () => {
  window.location.href = "mailto:efrainmedina19@gmail.com";
});
