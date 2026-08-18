/* =========================================================
   KC HUB — script.js
   Shared JavaScript for index.html, personal-details.html,
   and educational-details.html.

   Every block checks whether its target elements exist
   before attaching behavior, so this single file is safe
   to include on every page without errors.

   TABLE OF CONTENTS
   1. Mobile hamburger navigation
   2. Navbar shadow + active link highlighting on scroll
   3. Smooth scroll for in-page anchor links
   4. "Apply / Register / Join" buttons -> personal-details.html
   5. Field validation helpers (regex-based)
   6. Personal details page: validate + "Next" button
   7. Educational details page: validate + "Previous" / "Submit"
   8. Success modal open/close logic
   9. Scroll-reveal animation for sections
========================================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* -----------------------------------------------------
     1. MOBILE HAMBURGER NAVIGATION
  ----------------------------------------------------- */
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');
  const navOverlay = document.getElementById('navOverlay');

  function openMenu() {
    navLinks.classList.add('open');
    navOverlay.classList.add('show');
    menuToggle.classList.add('open');
    menuToggle.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function closeMenu() {
    navLinks.classList.remove('open');
    navOverlay.classList.remove('show');
    menuToggle.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  if (menuToggle && navLinks && navOverlay) {
    menuToggle.addEventListener('click', () => {
      navLinks.classList.contains('open') ? closeMenu() : openMenu();
    });
    navOverlay.addEventListener('click', closeMenu);
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', closeMenu);
    });
    window.addEventListener('resize', () => {
      if (window.innerWidth > 980) closeMenu();
    });
  }


  /* -----------------------------------------------------
     2. NAVBAR SHADOW + ACTIVE LINK HIGHLIGHTING ON SCROLL
  ----------------------------------------------------- */
  const navbar = document.getElementById('navbar');
  const sectionsWithNavLinks = document.querySelectorAll('[data-section]');

  window.addEventListener('scroll', () => {
    if (navbar) {
      navbar.classList.toggle('scrolled', window.scrollY > 10);
    }

    if (sectionsWithNavLinks.length > 0) {
      let currentSectionId = 'home';
      const scrollPosition = window.scrollY + 120;

      document.querySelectorAll('section[id]').forEach(section => {
        if (scrollPosition >= section.offsetTop) {
          currentSectionId = section.id;
        }
      });

      sectionsWithNavLinks.forEach(link => {
        link.classList.toggle('active', link.dataset.section === currentSectionId);
      });
    }
  });


  /* -----------------------------------------------------
     3. SMOOTH SCROLL FOR IN-PAGE ANCHOR LINKS
  ----------------------------------------------------- */
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const targetId = link.getAttribute('href');
      if (targetId.length > 1) {
        const target = document.querySelector(targetId);
        if (target) {
          e.preventDefault();
          const navbarHeight = navbar ? navbar.offsetHeight : 0;
          const targetPosition = target.getBoundingClientRect().top + window.scrollY - navbarHeight - 10;
          window.scrollTo({ top: targetPosition, behavior: 'smooth' });
        }
      }
    });
  });


  /* -----------------------------------------------------
     4. "APPLY / REGISTER / JOIN" BUTTONS
  ----------------------------------------------------- */
  const applyButtons = document.querySelectorAll(
    '.apply-btn, .register-btn, .join-btn'
  );

  applyButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      window.location.href = 'index2.html';
    });
  });


  /* -----------------------------------------------------
     5. FIELD VALIDATION HELPERS (regex-based)
     Each entry below maps a field's id to:
       - regex: the pattern the value must match
       - message: the error shown when it doesn't match
     Every field is required — an empty value always fails.
  ----------------------------------------------------- */

  // ---- Personal Details page patterns ----
  const personalValidators = {
    firstName: {
      regex: /^[A-Za-z][A-Za-z\s'-]{1,49}$/,
      message: 'Enter a valid first name (letters only, at least 2 characters).'
    },
    lastName: {
      regex: /^[A-Za-z][A-Za-z\s'-]{1,49}$/,
      message: 'Enter a valid last name (letters only, at least 2 characters).'
    },
    email: {
      regex: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
      message: 'Enter a valid email address (e.g. name@example.com).'
    },
    phone: {
      regex: /^0[789][01][0-9]{8}$/,
      message: 'Enter a valid phone number (11 digits).'
    },
    gender: {
      regex: /^(male|female|other|prefer-not)$/,
      message: 'Please select a gender.'
    },
    address: {
      regex: /^.{5,150}$/,
      message: 'Enter a valid address (at least 5 characters).'
    }
  };

  // ---- Educational Details page patterns ----
  const educationalValidators = {
    schoolName: {
      regex: /^[A-Za-z0-9À-ÿ\s.,'-]{2,100}$/,
      message: 'Enter a valid school name (at least 2 characters).'
    },
    department: {
      regex: /^[A-Za-z0-9\s.,'-]{2,100}$/,
      message: 'Enter a valid department name.'
    },
    course: {
      regex: /^[A-Za-z0-9\s.,'-]{2,100}$/,
      message: 'Enter a valid course of study.'
    },
    matricNo: {
      regex: /^[A-Za-z0-9/-]{3,20}$/,
      message: 'Enter a valid matric number (letters, numbers, / or - only).'
    },
    programmingExperience: {
      regex: /^(beginner|intermediate|advanced)$/,
      message: 'Please select your programming experience.'
    },
    track: {
      regex: /^(frontend|backend|design|data)$/,
      message: 'Please select an internship track.'
    }
  };

  /**
   * Validates one field element against a regex rule and
   * shows/clears an inline error message beneath it.
   * Returns true if valid, false if invalid.
   */
  function validateField(el, rule) {
    const value = el.value.trim();
    const isValid = rule.regex.test(value);

    // The <div class="field"> wrapper that contains the label + input
    const wrapper = el.closest('.field');
    console.log(wrapper);
    if (!wrapper) return isValid;

    // Remove any existing error message before re-checking
    const existingError = wrapper.querySelector('.field-error');
    if (existingError) existingError.remove();

    if (isValid) {
      el.classList.remove('field-invalid');
    } else {
      el.classList.add('field-invalid');
      const errorMsg = document.createElement('span');
      errorMsg.className = 'field-error';
      errorMsg.textContent = rule.message;
      wrapper.appendChild(errorMsg);
    }

    return isValid;
  }

  /**
   * Validates a file input (used for "Upload Application Letter").
   * Required: at least one file must be selected, and it must be
   * a .pdf, .doc, or .docx file.
   */
  function validateFileField(el) {
    const wrapper = el.closest('.field');
    const allowedPattern = /\.(pdf|doc|docx)$/i;
    const hasFile = el.files && el.files.length > 0;
    const isValid = hasFile && allowedPattern.test(el.files[0].name);

    if (!wrapper) return isValid;

    const existingError = wrapper.querySelector('.field-error');
    if (existingError) existingError.remove();

    if (isValid) {
      el.classList.remove('field-invalid');
    } else {
      el.classList.add('field-invalid');
      const errorMsg = document.createElement('span');
      errorMsg.className = 'field-error';
      errorMsg.textContent = hasFile
        ? 'Please upload a .pdf, .doc, or .docx file.'
        : 'Please upload your application letter.';
      wrapper.appendChild(errorMsg);
    }

    return isValid;
  }

  /**
   * Runs every validator in a given map against the form on
   * the current page. Returns true only if ALL fields pass.
   * Scrolls to and focuses the first invalid field, if any.
   */
  function validateForm(validatorMap) {
    let allValid = true;
    let firstInvalidEl = null;

    Object.keys(validatorMap).forEach(fieldId => {
      const el = document.getElementById(fieldId);
      if (!el) return; // skip if this field isn't on the current page

      const fieldIsValid = validateField(el, validatorMap[fieldId]);
      if (!fieldIsValid) {
        allValid = false;
        if (!firstInvalidEl) firstInvalidEl = el;
      }
    });

    if (firstInvalidEl) {
      firstInvalidEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
      firstInvalidEl.focus();
    }

    return allValid;
  }

  // Clear a field's error as soon as the user starts fixing it
  document.querySelectorAll('.details-form input, .details-form select').forEach(el => {
    el.addEventListener('input', () => {
      el.classList.remove('field-invalid');
      const wrapper = el.closest('.field');
      const existingError = wrapper && wrapper.querySelector('.field-error');
      if (existingError) existingError.remove();
    });
  });


  /* -----------------------------------------------------
     6. PERSONAL DETAILS PAGE — VALIDATE + "Next" BUTTON
     Every field must pass its regex check before the user
     can move on to educational-details.html.
  ----------------------------------------------------- */
  const contactForm = document.getElementById('contactForm');
  const contactValidators = {
    contactName: {
      regex: /^[A-Za-z][A-Za-z\s'-]{1,49}$/,
      message: 'Please enter your full name.'
    },
    contactEmail: {
      regex: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
      message: 'Please enter a valid email address.'
    },
    contactMessage: {
      regex: /^.{10,500}$/,
      message: 'Your message should be at least 10 characters long.'
    }
  };

  function validateCustomField(el, rule) {
    const value = el.value.trim();
    const isValid = rule.regex.test(value);
    const wrapper = el.closest('.contact-field');

    if (!wrapper) return isValid;

    const existingError = wrapper.querySelector('.field-error');
    if (existingError) existingError.remove();

    if (isValid) {
      el.classList.remove('field-invalid');
    } else {
      el.classList.add('field-invalid');
      const errorMsg = document.createElement('span');
      errorMsg.className = 'field-error';
      errorMsg.textContent = rule.message;
      wrapper.appendChild(errorMsg);
    }

    return isValid;
  }

  function validateContactForm() {
    let allValid = true;
    let firstInvalidEl = null;

    Object.keys(contactValidators).forEach(fieldId => {
      const el = document.getElementById(fieldId);
      if (!el) return;

      const fieldIsValid = validateCustomField(el, contactValidators[fieldId]);
      if (!fieldIsValid) {
        allValid = false;
        if (!firstInvalidEl) firstInvalidEl = el;
      }
    });

    if (firstInvalidEl) {
      firstInvalidEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
      firstInvalidEl.focus();
    }

    return allValid;
  }

  if (contactForm) {
    contactForm.querySelectorAll('input, textarea').forEach(el => {
      el.addEventListener('input', () => {
        el.classList.remove('field-invalid');
        const wrapper = el.closest('.contact-field');
        const existingError = wrapper && wrapper.querySelector('.field-error');
        if (existingError) existingError.remove();
      });
    });

    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const isFormValid = validateContactForm();
      if (!isFormValid) return;

      contactForm.reset();

      const existingSuccess = contactForm.querySelector('.form-success');
      if (existingSuccess) existingSuccess.remove();

      const successMessage = document.createElement('p');
      successMessage.className = 'form-success';
      successMessage.textContent = 'Your message has been sent successfully.';
      contactForm.appendChild(successMessage);
    });
  }

  const nextBtn = document.getElementById('nextBtn');

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      const isFormValid = validateForm(personalValidators);
      if (!isFormValid) return; // stop here — errors are already shown inline

      window.location.href = 'index3.html';
    });
  }


  /* -----------------------------------------------------
     7. EDUCATIONAL DETAILS PAGE — "Previous" / "Submit"
     Previous does NOT require validation (user is going back).
     Submit requires every text/select field AND the file
     upload to pass validation before the success modal opens.
  ----------------------------------------------------- */
  const prevBtn = document.getElementById('prevBtn');

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      window.location.href = 'index3.html';
    });
  }

  const submitBtn = document.getElementById('submitBtn');
  const successModal = document.getElementById('successModal');
  const applicationLetterInput = document.getElementById('applicationLetter');

  if (submitBtn && successModal) {
    submitBtn.addEventListener('click', () => {
      const areTextFieldsValid = validateForm(educationalValidators);
      const isFileValid = applicationLetterInput
        ? validateFileField(applicationLetterInput)
        : true;

      if (!areTextFieldsValid || !isFileValid) return; // stop here — errors are already shown inline

      openModal();
    });
  }


  /* -----------------------------------------------------
     8. SUCCESS MODAL — OPEN / CLOSE LOGIC
  ----------------------------------------------------- */
  function openModal() {
    successModal.classList.add('show');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    successModal.classList.remove('show');
    document.body.style.overflow = '';
  }

  if (successModal) {
    successModal.addEventListener('click', (e) => {
      if (e.target === successModal) closeModal();
    });

    const backHomeBtn = document.getElementById('backHomeBtn');
    if (backHomeBtn) {
      backHomeBtn.addEventListener('click', () => {
        window.location.href = 'index.html';
      });
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && successModal.classList.contains('show')) {
        closeModal();
      }
    });
  }


  /* -----------------------------------------------------
     9. SCROLL-REVEAL ANIMATION
  ----------------------------------------------------- */
  const revealTargets = document.querySelectorAll('.section, .hero');

  if (revealTargets.length > 0 && 'IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    revealTargets.forEach(target => {
      target.classList.add('pre-fade');
      revealObserver.observe(target);
    });
  }

});