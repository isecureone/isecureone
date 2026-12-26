(function () {
  const application = document.getElementById('career-application');
  const form = document.getElementById('career-form');
  if (!application || !form) return;

  const positionSelect = document.getElementById('career-position');
  const status = document.getElementById('career-status');
  const resumeInput = form.querySelector('input[name="resume"]');
  const linkedinInput = form.querySelector('input[name="linkedin"]');
  const submitButton = form.querySelector('button[type="submit"]');
  let lastApplyButton = null;
  const maxResumeSize = 5 * 1024 * 1024;
  const allowedExtensions = ['pdf', 'doc', 'docx'];

  function showStatus(message, state) {
    status.textContent = message;
    status.dataset.state = state || '';
  }

  document.querySelectorAll('[data-apply-position]').forEach((button) => {
    button.addEventListener('click', () => {
      lastApplyButton = button;
      positionSelect.value = button.dataset.applyPosition;
      showStatus('', '');
      application.hidden = false;
      application.scrollIntoView({ behavior: 'smooth', block: 'start' });
      form.querySelector('input[name="name"]').focus({ preventScroll: true });
    });
  });

  document.getElementById('cancel-application').addEventListener('click', () => {
    application.hidden = true;
    form.reset();
    showStatus('', '');
    if (lastApplyButton) lastApplyButton.focus();
  });

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const linkedin = linkedinInput.value.trim();
    if (linkedin && !/^[a-z][a-z0-9+.-]*:/i.test(linkedin)) {
      linkedinInput.value = 'https://' + linkedin.replace(/^\/+/, '');
    }
    if (!form.reportValidity()) return;

    const resume = resumeInput.files[0];
    if (!resume) {
      showStatus('Please attach your resume.', 'error');
      return;
    }

    const extension = resume.name.split('.').pop().toLowerCase();
    if (!allowedExtensions.includes(extension)) {
      showStatus('Please upload a PDF, DOC, or DOCX resume.', 'error');
      return;
    }
    if (resume.size > maxResumeSize) {
      showStatus('Your resume must be 5 MB or smaller.', 'error');
      return;
    }

    submitButton.disabled = true;
    showStatus('Saving your application securely…', '');

    try {
      const response = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' }
      });
      const result = await response.json();
      if (!response.ok || !result.success) {
        showStatus(result.message || 'Your application could not be saved. Please try again later.', 'error');
        return;
      }

      showStatus(result.message, 'success');
      form.reset();
    } catch (error) {
      console.error('Career application submission failed.', error);
      showStatus('Your application could not be saved. Please try again later.', 'error');
    } finally {
      submitButton.disabled = false;
    }
  });
})();
