// DOM Elements
const sections = document.querySelectorAll('.page-section');
const navLinks = document.querySelectorAll('.nav-link');
const jobListingsContainer = document.getElementById('job-listings');
const prepContentContainer = document.getElementById('prep-content');
const companyGridContainer = document.getElementById('company-grid');
const dsaTopicsContainer = document.getElementById('dsa-topics-list');
const jobSearchInput = document.getElementById('job-search');
const jobTypeFilter = document.getElementById('job-type-filter');

// App Initialization
document.addEventListener('DOMContentLoaded', () => {
    initRouting();
    renderJobs(DATA.jobs);
    renderPrep('aptitude');
    renderCompanies();
    renderDSA();
    setupEventListeners();
});

// Routing Logic
function initRouting() {
    window.addEventListener('hashchange', () => {
        const hash = window.location.hash.replace('#', '') || 'home';
        showSection(hash);
    });

    // Initial load
    const initialHash = window.location.hash.replace('#', '') || 'home';
    showSection(initialHash);
}

function showSection(sectionId) {
    sections.forEach(section => {
        section.classList.remove('active');
        if (section.id === sectionId) {
            section.classList.add('active');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('data-section') === sectionId) {
            link.classList.add('active');
        }
    });

    window.scrollTo(0, 0);
}

// Rendering Jobs
function renderJobs(jobs) {
    jobListingsContainer.innerHTML = jobs.map(job => `
        <div class="card job-card">
            <div class="company-logo" style="color: ${job.color}; border: 1px solid ${job.color}33;">${job.logoLetter}</div>
            <h3 class="job-title">${job.title}</h3>
            <div class="company-name">${job.company} • ${job.location}</div>
            <div class="tags">
                ${job.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
                <span class="tag">${job.type}</span>
            </div>
            <div class="job-footer">
                <span class="salary">${job.salary}</span>
                <button class="btn btn-primary" style="float: right;">Apply Now</button>
            </div>
        </div>
    `).join('');
}

// Rendering Preparation Content
function renderPrep(category) {
    const items = DATA.prep[category];
    prepContentContainer.innerHTML = items.map(item => `
        <div class="card prep-card">
            <h3>${item.title}</h3>
            <p>${item.topics ? `Topics: ${item.topics.join(', ')}` : (item.guide || '')}</p>
            <div style="margin-top: 20px; display: flex; justify-content: space-between; align-items: center;">
                <span class="tag">${item.problems ? `${item.problems} Problems` : 'Study Material'}</span>
                <button class="btn btn-secondary">View Details</button>
            </div>
        </div>
    `).join('');
}

// Rendering Companies
function renderCompanies() {
    companyGridContainer.innerHTML = DATA.companies.map(company => `
        <div class="card company-card">
            <h3 style="color: ${company.color}">${company.name}</h3>
            <p><strong>Hiring:</strong> ${company.hiring}</p>
            <p><strong>Process:</strong> ${company.process}</p>
            <p><strong>Eligibility:</strong> ${company.eligibility}</p>
            <div class="rounds-list" style="margin-top: 16px;">
                ${company.rounds.map(round => `<div style="font-size: 0.85rem; padding: 4px 0; border-bottom: 1px solid var(--card-border);">⬢ ${round}</div>`).join('')}
            </div>
        </div>
    `).join('');
}

// Rendering DSA Sheet
function renderDSA() {
    const solvedProblems = JSON.parse(localStorage.getItem('solvedProblems') || '[]');
    let totalProblems = 0;

    dsaTopicsContainer.innerHTML = DATA.dsa.map(topicGroup => {
        totalProblems += topicGroup.problems.length;
        return `
            <div class="topic-group">
                <div class="topic-header">
                    <h3>${topicGroup.topic}</h3>
                    <span class="tag">${topicGroup.problems.length} Problems</span>
                </div>
                <table class="problem-table">
                    <tbody>
                        ${topicGroup.problems.map(problem => {
            const isSolved = solvedProblems.includes(problem.id);
            return `
                                <tr>
                                    <td width="40">
                                        <input type="checkbox" class="problem-checkbox" 
                                               data-id="${problem.id}" ${isSolved ? 'checked' : ''}>
                                    </td>
                                    <td class="problem-title">
                                        <a href="${problem.link}" target="_blank" style="color: inherit; text-decoration: none;">${problem.name}</a>
                                    </td>
                                    <td width="100">
                                        <span class="difficulty-tag ${problem.difficulty.toLowerCase()}">${problem.difficulty}</span>
                                    </td>
                                </tr>
                            `;
        }).join('')}
                    </tbody>
                </table>
            </div>
        `;
    }).join('');

    updateDSAProgress(solvedProblems.length, totalProblems);
}

function updateDSAProgress(solved, total) {
    const progressText = document.getElementById('dsa-progress-text');
    const progressFill = document.getElementById('dsa-progress-fill');

    progressText.innerText = `${solved}/${total} Solved`;
    progressFill.style.width = `${(solved / total) * 100}%`;
}

// Event Listeners
function setupEventListeners() {
    // Search Filtering
    const filterJobs = () => {
        const query = jobSearchInput.value.toLowerCase();
        const type = jobTypeFilter.value;

        const filtered = DATA.jobs.filter(job => {
            const matchesQuery = job.title.toLowerCase().includes(query) ||
                job.company.toLowerCase().includes(query) ||
                job.tags.some(t => t.toLowerCase().includes(query));
            const matchesType = type === 'all' || job.type.toLowerCase() === type;
            return matchesQuery && matchesType;
        });
        renderJobs(filtered);
    };

    jobSearchInput.addEventListener('input', filterJobs);
    jobTypeFilter.addEventListener('change', filterJobs);

    // Prep Tabs
    const tabs = document.querySelectorAll('.prep-tab');
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            renderPrep(tab.getAttribute('data-category'));
        });
    });

    // DSA Checkboxes
    dsaTopicsContainer.addEventListener('change', (e) => {
        if (e.target.classList.contains('problem-checkbox')) {
            const problemId = e.target.getAttribute('data-id');
            let solvedProblems = JSON.parse(localStorage.getItem('solvedProblems') || '[]');

            if (e.target.checked) {
                if (!solvedProblems.includes(problemId)) solvedProblems.push(problemId);
            } else {
                solvedProblems = solvedProblems.filter(id => id !== problemId);
            }

            localStorage.setItem('solvedProblems', JSON.stringify(solvedProblems));

            // Re-calculate progress
            const total = DATA.dsa.reduce((acc, curr) => acc + curr.problems.length, 0);
            updateDSAProgress(solvedProblems.length, total);
        }
    });

    // Mobile Toggle (Basic)
    const mobileToggle = document.querySelector('.mobile-toggle');
    const navLinksList = document.querySelector('.nav-links');
    mobileToggle.addEventListener('click', () => {
        navLinksList.style.display = navLinksList.style.display === 'flex' ? 'none' : 'flex';
        navLinksList.style.flexDirection = 'column';
        navLinksList.style.position = 'absolute';
        navLinksList.style.top = 'var(--nav-height)';
        navLinksList.style.background = 'var(--bg-color)';
        navLinksList.style.width = '100%';
        navLinksList.style.left = '0';
        navLinksList.style.padding = '20px';
    });

    // Theme Toggle
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;

    // Check for saved theme
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
        body.classList.add('light-theme');
    }

    themeToggle.addEventListener('click', () => {
        body.classList.toggle('light-theme');
        const currentTheme = body.classList.contains('light-theme') ? 'light' : 'dark';
        localStorage.setItem('theme', currentTheme);
    });
}
