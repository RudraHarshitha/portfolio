
const nav = document.querySelector('.nav');
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelectorAll('.nav a');
const sections = document.querySelectorAll('main section[id]');

const modal = document.querySelector('#projectModal');
const modalTitle = document.querySelector('#modalTitle');
const modalEyebrow = document.querySelector('#modalEyebrow');
const modalDescription = document.querySelector('#modalDescription');
const modalTags = document.querySelector('#modalTags');

const projectDetails = {
  rag: {
    eyebrow: 'AI / MACHINE LEARNING · RESEARCH',
    title: 'Mitigating Hallucinations in Large Language Models',
    description:
      'This project explores Retrieval-Augmented Generation (RAG), where relevant external information is retrieved and supplied to a language model to help ground its responses. The research focus includes retrieval quality, source relevance and evaluating factual reliability.',
    tags: ['Python', 'RAG', 'LLMs', 'Evaluation']
  },

  aviation: {
    eyebrow: 'PREDICTIVE AI · DEEP LEARNING',
    title: 'AI-Based Prediction of Hard Landing Risks',
    description:
      'A hybrid LSTM research project that combines pilot-related, actuator-related and physical flight features to estimate hard-landing risk before touchdown. The intended application is decision support for safer approach planning.',
    tags: ['Python', 'LSTM', 'TensorFlow', 'Aviation']
  },

  iot: {
    eyebrow: 'GREEN IoT · RESEARCH PAPER',
    title:
      'Lightweight Secure Compression for Energy-Efficient Green IoT Applications',
    description:
      'A research paper on lightweight secure compression techniques intended to support energy-efficient data handling in Green IoT applications. Accepted for ICACECS 2026.',
    tags: ['IoT', 'Compression', 'Security', 'Energy Efficiency']
  }
};

// Mobile navigation
if (menuToggle && nav) {
  menuToggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');

    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute(
      'aria-label',
      isOpen ? 'Close navigation' : 'Open navigation'
    );
  });
}

// Close mobile navigation after clicking a link
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    nav?.classList.remove('open');
    menuToggle?.setAttribute('aria-expanded', 'false');
  });
});

// Active navigation section
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          navLinks.forEach(link => {
            link.classList.toggle(
              'active',
              link.getAttribute('href') === `#${entry.target.id}`
            );
          });
        }
      });
    },
    {
      rootMargin: '-25% 0px -60% 0px'
    }
  );

  sections.forEach(section => observer.observe(section));
}

// Open project detail modal
function openProject(key) {
  const project = projectDetails[key];

  if (!project || !modal) return;

  modalEyebrow.textContent = project.eyebrow;
  modalTitle.textContent = project.title;
  modalDescription.textContent = project.description;

  modalTags.replaceChildren(
    ...project.tags.map(tag => {
      const span = document.createElement('span');
      span.textContent = tag;
      return span;
    })
  );

  modal.showModal();
}

// Project selection and modal
document.querySelectorAll('.project-card').forEach(card => {
  const selectProject = () => {
    document.querySelectorAll('.project-card').forEach(item => {
      item.classList.toggle('selected', item === card);
    });
  };

  const projectButton = card.querySelector('.project-open');

  if (projectButton) {
    projectButton.addEventListener('click', event => {
      event.stopPropagation();
      selectProject();
      openProject(card.dataset.project);
    });
  }

  card.addEventListener('click', () => {
    selectProject();
    openProject(card.dataset.project);
  });

  card.addEventListener('keydown', event => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      selectProject();
      openProject(card.dataset.project);
    }
  });
});

// Close project modal
const closeButton = document.querySelector('.modal-close');

if (closeButton && modal) {
  closeButton.addEventListener('click', () => {
    modal.close();
  });

  modal.addEventListener('click', event => {
    if (event.target === modal) {
      modal.close();
    }
  });
}

// Automatically update footer year
const yearElement = document.querySelector('#year');

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

// Experience and Education card selection
document
  .querySelectorAll('.experience-card, .education-card')
  .forEach(card => {
    card.setAttribute('tabindex', '0');

    card.addEventListener('click', () => {
      const group = card.classList.contains('education-card')
        ? '.education-card'
        : '.experience-card';

      document.querySelectorAll(group).forEach(item => {
        item.classList.toggle('selected', item === card);
      });
    });

    card.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        card.click();
      }
    });
  });

// Skills card selection
document.querySelectorAll('.skill-card').forEach(card => {
  card.setAttribute('tabindex', '0');

  const selectSkill = () => {
    document.querySelectorAll('.skill-card').forEach(item => {
      item.classList.toggle('selected', item === card);
    });
  };

  card.addEventListener('click', selectSkill);

  card.addEventListener('keydown', event => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      selectSkill();
    }
  });
});
