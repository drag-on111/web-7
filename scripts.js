const projects = [
  { id: 1, title: "Сайт-візитка", tech: "HTML/CSS" },
  { id: 2, title: "Todo App", tech: "JavaScript" },
  { id: 3, title: "Портфоліо", tech: "HTML/CSS/JS" }
];
const container = document.querySelector('#projects-container');
const searchInput = document.querySelector('#search-input');
function createProjectCard(project) {
  return `
    <div class="project-card">
      <h3>${project.title}</h3>
      <p>${project.tech}</p>
    </div>
  `;
}
function renderProjects(list) {
  if (!container) return;
  const html = list
    .map(project => createProjectCard(project))
    .join('');
  container.innerHTML = html;
}
renderProjects(projects);
if (searchInput) {
  searchInput.addEventListener('input', () => {
    const value = searchInput.value.toLowerCase().trim(); // Додано .trim(), щоб ігнорувати випадкові пробіли
    const filtered = projects.filter(project =>
      project.title.toLowerCase().includes(value) || 
      project.tech.toLowerCase().includes(value) // Бонус: тепер шукає ще й за технологіями!
    );
    renderProjects(filtered);
  });
}