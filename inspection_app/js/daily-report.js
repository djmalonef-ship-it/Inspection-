// daily-report.js
// This script drives the daily inspection report form. It renders fields based on the
// selected template, collects form data, and stores reports in localStorage for
// demonstration purposes. In a production environment, this data could be sent
// to a backend service instead.

document.addEventListener('DOMContentLoaded', () => {
  const templateSelect = document.getElementById('templateSelect');
  const reportForm = document.getElementById('reportForm');
  const saveDraftBtn = document.getElementById('saveDraftBtn');
  const reviewBtn = document.getElementById('reviewBtn');
  const reviewModal = document.getElementById('reviewModal');
  const reviewContent = document.getElementById('reviewContent');
  const closeReviewBtn = document.getElementById('closeReviewBtn');

  // Render form whenever the template selection changes
  templateSelect.addEventListener('change', () => {
    renderForm();
  });

  // Render form on initial load
  renderForm();

  // Save draft handler
  saveDraftBtn.addEventListener('click', () => {
    const report = collectFormData();
    saveReport(report);
    alert('Report saved as draft.');
  });

  // Review report handler
  reviewBtn.addEventListener('click', () => {
    const report = collectFormData();
    reviewContent.textContent = JSON.stringify(report, null, 2);
    reviewModal.classList.remove('hidden');
  });

  // Close review modal
  if (closeReviewBtn) {
    closeReviewBtn.addEventListener('click', () => {
      reviewModal.classList.add('hidden');
    });
  }

  // Create and render the report form based on the selected template
  function renderForm() {
    const templateKey = templateSelect.value;
    const template = TEMPLATES[templateKey];
    reportForm.innerHTML = '';
    if (!template) return;

    template.sections.forEach((section, sectionIndex) => {
      const sectionEl = document.createElement('section');
      const heading = document.createElement('h3');
      heading.textContent = section.title;
      sectionEl.appendChild(heading);

      section.fields.forEach((field) => {
        const fieldId = `${sectionIndex}_${field.id}`;
        const wrapper = document.createElement('div');

        const label = document.createElement('label');
        label.setAttribute('for', fieldId);
        label.textContent = field.label + (field.required ? ' *' : '');
        wrapper.appendChild(label);

        let input;
        switch (field.type) {
          case 'textarea':
            input = document.createElement('textarea');
            break;
          case 'select':
            input = document.createElement('select');
            // populate options
            field.options.forEach((opt) => {
              const option = document.createElement('option');
              option.value = opt;
              option.textContent = opt;
              input.appendChild(option);
            });
            break;
          case 'number':
            input = document.createElement('input');
            input.type = 'number';
            input.step = 'any';
            break;
          case 'date':
          case 'time':
            input = document.createElement('input');
            input.type = field.type;
            break;
          default:
            input = document.createElement('input');
            input.type = 'text';
        }

        input.id = fieldId;
        input.name = field.id;
        if (field.placeholder) input.placeholder = field.placeholder;
        if (field.required) input.required = true;

        wrapper.appendChild(input);
        sectionEl.appendChild(wrapper);
      });
      reportForm.appendChild(sectionEl);
    });
  }

  // Gather form data into a structured object
  function collectFormData() {
    const templateKey = templateSelect.value;
    const template = TEMPLATES[templateKey];
    const report = {
      template: templateKey,
      templateName: template.name,
      status: 'Draft',
      createdAt: new Date().toISOString(),
      fields: {},
    };
    template.sections.forEach((section, sectionIndex) => {
      section.fields.forEach((field) => {
        const fieldId = `${sectionIndex}_${field.id}`;
        const input = reportForm.querySelector(`#${fieldId}`);
        if (!input) return;
        let value;
        if (input.type === 'checkbox' || input.type === 'radio') {
          value = input.checked;
        } else {
          value = input.value;
        }
        report.fields[field.id] = value;
      });
    });
    return report;
  }

  // Save report to localStorage
  function saveReport(report) {
    const existingRaw = localStorage.getItem('inspection_reports');
    let existing;
    try {
      existing = existingRaw ? JSON.parse(existingRaw) : [];
    } catch (err) {
      existing = [];
    }
    existing.push(report);
    localStorage.setItem('inspection_reports', JSON.stringify(existing));
  }
});