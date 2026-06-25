// ============================================================
// Enerlysis — Form handler (sprint inquiries + career applications)
// Uses mailto: — no third-party service required.
// The visitor's email client opens with all fields pre-filled.
// ============================================================

const RECIPIENT = 'info@enerlysisx.com';

// ---- Sprint form ----
const SPRINT_LABELS = {
  name:      'Name',
  email:     'Email',
  company:   'Company',
  challenge: 'Technical challenge',
  decision:  'Decision to make',
  timeline:  'Timeline',
  geometry:  'CAD geometry available',
  data:      'Data / documentation available',
};
const SPRINT_SKIP = new Set(['access_key', 'botcheck', 'subject', 'sprint', 'from_name']);

// ---- Career form ----
const CAREER_LABELS = {
  name:          'Name',
  email:         'Email',
  phone:         'Phone',
  role:          'Role applying for',
  experience:    'Years of experience',
  background:    'Technical background & tools',
  why_enerlysis: 'Why Enerlysis',
  linkedin:      'LinkedIn profile',
  availability:  'Availability',
};
const CAREER_SKIP = new Set(['subject', 'form_type']);

function buildMailto(data, subject, typeLabel, fieldLabels, skipFields) {
  const lines = [typeLabel, ''];
  for (const [key, value] of data.entries()) {
    if (skipFields.has(key) || !String(value).trim()) continue;
    const label = fieldLabels[key] || key;
    const val   = String(value).trim();
    if (val.includes('\n')) {
      lines.push(label + ':');
      lines.push(val);
      lines.push('');
    } else {
      lines.push(label + ': ' + val);
    }
  }
  return 'mailto:' + RECIPIENT
       + '?subject=' + encodeURIComponent(subject)
       + '&body='    + encodeURIComponent(lines.join('\n'));
}

document.addEventListener('DOMContentLoaded', () => {

  // ---- Sprint form handler ----
  const sprintForm = document.getElementById('sprint-form');
  if (sprintForm) {
    const submitBtn = document.getElementById('submit-btn');
    const successEl = document.getElementById('form-success');

    sprintForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!sprintForm.checkValidity()) { sprintForm.reportValidity(); return; }

      submitBtn.disabled = true;
      submitBtn.textContent = 'Opening email…';

      const data    = new FormData(sprintForm);
      const sprint  = data.get('sprint') || 'Sprint inquiry';
      const subject = 'Enerlysis inquiry — ' + sprint;
      const mailto  = buildMailto(data, subject, 'Sprint: ' + sprint, SPRINT_LABELS, SPRINT_SKIP);

      window.location.href = mailto;

      setTimeout(() => {
        sprintForm.style.display = 'none';
        if (successEl) successEl.style.display = 'flex';
      }, 600);
    });
  }

  // ---- Career form handler ----
  const careerForm = document.getElementById('career-form');
  if (careerForm) {
    const submitBtn = document.getElementById('career-submit-btn');
    const successEl = document.getElementById('career-form-success');

    careerForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!careerForm.checkValidity()) { careerForm.reportValidity(); return; }

      submitBtn.disabled = true;
      submitBtn.textContent = 'Opening email…';

      const data    = new FormData(careerForm);
      const role    = data.get('role') || 'General application';
      const subject = 'Career Application — ' + role + ' — Enerlysis';
      const mailto  = buildMailto(data, subject, 'Career Application: ' + role, CAREER_LABELS, CAREER_SKIP);

      window.location.href = mailto;

      setTimeout(() => {
        careerForm.style.display = 'none';
        if (successEl) successEl.style.display = 'flex';
      }, 600);
    });
  }

});
