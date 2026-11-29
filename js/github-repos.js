const repoMelding = document.getElementById("repo-melding");
const repoLijst = document.getElementById("repo-lijst");
const repoSjabloon = document.getElementById("repo-sjabloon");

fetch("https://api.github.com/users/Jester-za/repos?sort=updated&per_page=6")
    .then(response => {
        if (response.ok) {
            return response.json();
        } else {
            return Promise.reject(response.status);
        }
    })
    .then(repos => {
        if (repos.length === 0) {
            repoMelding.textContent = "Er zijn momenteel nog geen openbare repositories gevonden.";
            return;
        }

        repoMelding.textContent = "";

        for (const repo of repos) {
            const item = repoSjabloon.content.cloneNode(true);

            const naam = item.querySelector('[data-veld="naam"]');
            naam.href = repo.html_url;
            naam.textContent = repo.name;

            item.querySelector('[data-veld="beschrijving"]').textContent = repo.description || "Geen beschrijving beschikbaar.";
            item.querySelector('[data-veld="taal"]').textContent = repo.language || "HTML / CSS";

            repoLijst.append(item);
        }
    })
    .catch(fout => {
        repoMelding.textContent = "De GitHub-projecten konden niet worden geladen. Probeer het later opnieuw.";
        console.error("Fout bij het ophalen: " + fout);
    });