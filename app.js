
const $ = s => document.querySelector(s);

const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
}[c]));

const put = (s, v) => {
    const el = $(s);
    if (el) el.textContent = v || '';
};

const html = (s, v) => {
    const el = $(s);
    if (el) el.innerHTML = v;
};

const safeUrl = u =>
    /^(https?:|mailto:|tel:)/.test(u || '') ? u : '';


// ==========================================
// PROJECT CARD
// ==========================================

function projectCard(p) {

    const projectImage = p.gallery?.[0] || p.image;

    const imageContent = projectImage
        ? `
            <img
                src="${esc(projectImage)}"
                alt="${esc(p.title)}"
                loading="lazy"
            >
          `
        : `
            <div class="placeholder">
                ${p.tools.slice(0, 3).map(esc).join(' / ')}
            </div>
          `;

    return `
        <article class="project">

            <div class="cover">
                ${imageContent}
            </div>

            <div class="project-content">

                <span class="pill">
                    ${esc(p.category)}
                </span>

                <h3>${esc(p.title)}</h3>

                <p>${esc(p.summary)}</p>

                <p class="project-tools">
                    ${p.tools.map(esc).join(' · ')}
                </p>

                <div class="project-buttons">

                    <a class="button"
                       href="project.html?id=${encodeURIComponent(p.id)}">
                        Read case study →
                    </a>

                    <a class="button"
                       href="${esc(safeUrl(p.github))}"
                       target="_blank"
                       rel="noopener noreferrer">
                        GitHub ↗
                    </a>

                </div>

            </div>

        </article>
    `;
}


// ==========================================
// HOME PAGE
// ==========================================

if ($('#name')) {

    // Profile information

    put('#name', PROFILE.name);
    put('#role', PROFILE.role);
    put('#status', PROFILE.status);
    html('#intro', `
    <span id="typing-text"></span>
    <span class="typing-cursor">|</span>
`);
    html('#aboutText', `
    <span id="about-typing-text"></span>
    <span class="typing-cursor">|</span>
`);


    // Profile photo

    const photo = $('#photo');

    if (photo && PROFILE.photo) {

        photo.src = PROFILE.photo;

        photo.onload = () => {
            const initials = $('#initials');
            if (initials) initials.style.display = 'none';
        };

        photo.onerror = () => {
            photo.style.display = 'none';
        };

    } else if (photo) {

        photo.style.display = 'none';

    }


    // Statistics

    html(
        '#stats',
        STATS.map(([n, t]) => `
            <div>
                <strong>${esc(n)}</strong>
                <small>${esc(t)}</small>
            </div>
        `).join('')
    );


    // Project filters and rendering

    function render(filter) {

        const filteredProjects = PROJECTS.filter(p =>
            filter === 'All' || p.tools.includes(filter)
        );

        html(
            '#projectList',
            filteredProjects.map(projectCard).join('')
        );

        document.querySelectorAll('#filters button')
            .forEach(button => {
                button.classList.toggle(
                    'active',
                    button.textContent === filter
                );
            });
    }


    // Generate filters

    const filters = [
        'All',
        ...new Set(PROJECTS.flatMap(p => p.tools))
    ];

    html(
        '#filters',
        filters.map(t => `
            <button type="button">${esc(t)}</button>
        `).join('')
    );

    document.querySelectorAll('#filters button')
        .forEach(button => {
            button.onclick = () => render(button.textContent);
        });

    render('All');


    // Skills

    html(
        '#skillList',
        SKILLS.map(s => `
            <div class="card">
                <h3>${esc(s.title)}</h3>
                <p>${s.items.map(esc).join(' · ')}</p>
            </div>
        `).join('')
    );


    // Certifications

    html(
        '#certList',
        CERTIFICATIONS.map(c => `
            <div class="card">
                <h3>${esc(c.name)}</h3>
                <p>${esc(c.issuer)} ${esc(c.code)}</p>
                <a href="${esc(safeUrl(c.link))}"
                   target="_blank"
                   rel="noopener noreferrer">
                    Verify credential →
                </a>
            </div>
        `).join('')
    );


    // Experience

    html(
        '#experienceList',
        EXPERIENCE.map(e => `
            <div class="card">
                <small>${esc(e.date)}</small>
                <h3>${esc(e.title)}</h3>
                <p>${esc(e.org)}</p>
                <p>${esc(e.description)}</p>
            </div>
        `).join('')
    );


    // Contact links
 
    // ==========================================
    // CONTACT FORM
    // ==========================================

    html('#contactLinks', `
        <form class="message-form" id="messageForm">
          
            <h3>Contact Me</h3>

            <p>
                I'm currently exploring Data Engineering opportunities in Canada.
    If you're hiring, know of a relevant opportunity, or would like to
    connect about data engineering, I'd be happy to hear from you..
            </p>

            <label for="senderName">Your name</label>
            <input
                id="senderName"
                type="text"
                placeholder="Enter your name"
                required
            >

            <label for="senderEmail">Your email</label>
            <input
                id="senderEmail"
                type="email"
                placeholder="Enter your email"
                required
            >

            <label for="senderMessage">Your message</label>
            <textarea
                id="senderMessage"
                rows="5"
                placeholder="Write your message..."
                required
            ></textarea>

            <button type="submit" class="button" id="sendButton">
                Send message →
            </button>

            <p id="formStatus" role="status" aria-live="polite"></p>

        </form>
    `);


    // Handle contact form submission

    document.querySelector('#messageForm')
        ?.addEventListener('submit', async function(event) {

            event.preventDefault();

            const name = $('#senderName').value.trim();
            const email = $('#senderEmail').value.trim();
            const message = $('#senderMessage').value.trim();

            const sendButton = $('#sendButton');
            const formStatus = $('#formStatus');

            sendButton.disabled = true;
            sendButton.textContent = 'Sending...';

            formStatus.textContent = '';
            formStatus.style.color = '';

            try {

                const response = await fetch(
                    'https://portfolio-backend-7j3y.onrender.com/contact',
                    {
                        method: 'POST',

                        headers: {
                            'Content-Type': 'application/json'
                        },

                        body: JSON.stringify({
                            name: name,
                            email: email,
                            message: message
                        })
                    }
                );

                const result = await response.json();

                if (!response.ok) {
                    throw new Error(
                        result.message || 'Unable to send your message.'
                    );
                }

                formStatus.textContent =
                    'Your message has been sent successfully! I will get back to you soon.';

                formStatus.style.color = '#4ade80';

                document.querySelector('#messageForm').reset();

            } catch (error) {

                console.error('Contact form error:', error);

                formStatus.textContent =
                    'Sorry, your message could not be sent. Please try again later.';

                formStatus.style.color = '#f87171';

            } finally {

                sendButton.disabled = false;
                sendButton.textContent = 'Send message →';

            }

        });

 



    // Mobile navigation

    if ($('#menu')) {
        $('#menu').onclick = () => {
            $('#navlinks')?.classList.toggle('open');
        };
    }

}


// ==========================================
// INDIVIDUAL PROJECT CASE STUDY PAGE
// ==========================================

else if ($('#case')) {

    const params = new URLSearchParams(location.search);

    const projectId = params.get('id');

    const p = PROJECTS.find(x => x.id === projectId);


    if (!p) {

        put('#case', 'Project not found.');

    } else {

        const sections = [
            ['Business problem', p.problem],
            ['Approach', p.process],
            ['Skills', p.skills]
        ];

        const caseContent = `
            <h1>${esc(p.title)}</h1>

            <p>${esc(p.summary)}</p>

            ${sections
                .filter(section => section[1])
                .map(([title, content]) => `
                    <section>
                        <h2>${esc(title)}</h2>

                        ${
                            Array.isArray(content)
                                ? `
                                    <ul>
                                        ${content.map(item => `
                                            <li>${esc(item)}</li>
                                        `).join('')}
                                    </ul>
                                  `
                                : `<p>${esc(content)}</p>`
                        }

                    </section>
                `).join('')}

            <a class="button"
               href="${esc(safeUrl(p.github))}"
               target="_blank"
               rel="noopener noreferrer">
                View code on GitHub
            </a>
        `;

        html('#case', caseContent);

    }

}

function startTypingWhenVisible(sectionId, textElementId, text, speed) {
    const section = document.getElementById(sectionId);
    const typingElement = document.getElementById(textElementId);

    if (!section || !typingElement) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                observer.unobserve(section);

                let charIndex = 0;

                function typeEffect() {
                    if (charIndex < text.length) {
                        typingElement.textContent += text.charAt(charIndex);
                        charIndex++;
                        setTimeout(typeEffect, speed);
                    }
                }

                typeEffect();
            }
        });
    }, {
        threshold: 0.2
    });

    observer.observe(section);
}

// INTRO: starts when Home section is visible
startTypingWhenVisible(
    "home",
    "typing-text",
    "I build scalable data pipelines and transform complex data into meaningful insights. With hands-on experience in Azure, Databricks, Microsoft Fabric, PySpark and SQL, I develop reliable data solutions that support business decisions.",
    35
);

// ABOUT: starts when About section is visible
startTypingWhenVisible(
    "about",
    "about-typing-text",
    PROFILE.about,
    25
);

