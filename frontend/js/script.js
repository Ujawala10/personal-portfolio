// ===== FETCH PROJECTS =====
async function fetchProjects() {
  try {
    const res = await fetch('http://localhost:5000/api/projects');
    const projects = await res.json();

    const projectList = document.getElementById('project-list');
    projectList.innerHTML = '';

    projects.forEach(proj => {
      const card = document.createElement('div');
      card.className = 'project-card';
      card.innerHTML = `
        <h3>${proj.title}</h3>
        <p>${proj.description}</p>
        <a href="${proj.link}" target="_blank">View Project</a>
      `;
      projectList.appendChild(card);
    });
  } catch (err) {
    console.error('Error fetching projects:', err);
  }
}

// ===== FETCH SKILLS =====
async function fetchSkills() {
  try {
    const res = await fetch('http://localhost:5000/api/skills');
    const skills = await res.json();

    const skillList = document.getElementById('skill-list');
    skillList.innerHTML = '';

    skills.forEach(skill => {
      const li = document.createElement('li');
      li.textContent = `${skill.name} - ${skill.level}`;
      skillList.appendChild(li);
    });
  } catch (err) {
    console.error('Error fetching skills:', err);
  }
}

// ===== CONTACT FORM =====
const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

contactForm.addEventListener('submit', async (e) => {
  e.preventDefault();

  const name = contactForm.name.value.trim();
  const email = contactForm.email.value.trim();
  const message = contactForm.message.value.trim();

  if (!name || !email || !message) {
    formMessage.textContent = "Please fill in all fields";
    formMessage.style.color = "red";
    return;
  }

  try {
    const res = await fetch('http://localhost:5000/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, message })
    });

    const data = await res.json();

    if (res.ok) {
      formMessage.textContent = data.message;
      formMessage.style.color = "green";
      contactForm.reset();
    } else {
      formMessage.textContent = data.message || "Something went wrong";
      formMessage.style.color = "red";
    }
  } catch (err) {
    formMessage.textContent = "Server not reachable";
    formMessage.style.color = "red";
  }
});

// ===== INITIALIZE =====
fetchProjects();
fetchSkills();
