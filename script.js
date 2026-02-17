const nameInput = document.getElementById("name");
const aboutInput = document.getElementById("about");
const skillsInput = document.getElementById("skills");
const projectInput = document.getElementById("project");
const emailInput = document.getElementById("email");

nameInput.addEventListener("input", () => {
    document.getElementById("preview-name").innerText = nameInput.value || "Your Name";
});

aboutInput.addEventListener("input", () => {
    document.getElementById("preview-about").innerText = aboutInput.value || "Your bio will appear here";
});

skillsInput.addEventListener("input", () => {
    const skillsList = document.getElementById("preview-skills");
    skillsList.innerHTML = "";
    const skills = skillsInput.value.split(",");
    skills.forEach(skill => {
        if (skill.trim() !== "") {
            const li = document.createElement("li");
            li.innerText = skill.trim();
            skillsList.appendChild(li);
        }
    });
});

projectInput.addEventListener("input", () => {
    document.getElementById("preview-project").innerText = projectInput.value || "Your project title";
});

emailInput.addEventListener("input", () => {
    document.getElementById("preview-email").innerText = emailInput.value || "your@email.com";
});
const templateSelect = document.getElementById("template");
const preview = document.getElementById("preview");

templateSelect.addEventListener("change", () => {
    preview.className = "preview-section " + templateSelect.value;
});

