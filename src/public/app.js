const STORAGE_KEY = "resumeBuilderData_v1";

const dom = {
  form: document.getElementById("resume-form"),
  preview: document.getElementById("resume-preview"),
  educationList: document.getElementById("education-list"),
  workList: document.getElementById("work-list"),
  skillsList: document.getElementById("skills-list"),
  addEducation: document.getElementById("add-education"),
  addWork: document.getElementById("add-work"),
  addSkill: document.getElementById("add-skill"),
  skillInput: document.getElementById("skill-input"),
  printBtn: document.getElementById("print-btn"),
};

const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

const validatePhone = (phone) => {
  const re = /^\+?[0-9 \-()]{7,25}$/;
  return re.test(phone.trim());
};

const createFieldError = (name, message) => {
  const span = document.querySelector(`span[data-error-for="${name}"]`);
  if (!span) return;
  span.textContent = message;
};

const clearErrors = () => {
  document.querySelectorAll("span.error").forEach((el) => (el.textContent = ""));
};

const getFormData = () => {
  const form = dom.form;
  const formData = new FormData(form);

  const education = [];
  dom.educationList.querySelectorAll(".education-item").forEach((item) => {
    const institution = item.querySelector("input[name='institution']").value.trim();
    const degree = item.querySelector("input[name='degree']").value.trim();
    const start = item.querySelector("input[name='edu-start']").value;
    const end = item.querySelector("input[name='edu-end']").value;
    if (institution || degree || start || end) {
      education.push({ institution, degree, start, end });
    }
  });

  const workExperience = [];
  dom.workList.querySelectorAll(".work-item").forEach((item) => {
    const company = item.querySelector("input[name='company']").value.trim();
    const position = item.querySelector("input[name='position']").value.trim();
    const start = item.querySelector("input[name='work-start']").value;
    const end = item.querySelector("input[name='work-end']").value;
    const responsibilities = item
      .querySelector("textarea[name='responsibilities']")
      .value.trim()
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean);

    if (company || position || start || end || responsibilities.length) {
      workExperience.push({ company, position, start, end, responsibilities });
    }
  });

  const skills = [];
  dom.skillsList.querySelectorAll(".chip").forEach((chip) => {
    const value = chip.dataset.value;
    if (value) skills.push(value);
  });

  return {
    name: formData.get("name")?.toString().trim() || "",
    email: formData.get("email")?.toString().trim() || "",
    phone: formData.get("phone")?.toString().trim() || "",
    summary: formData.get("summary")?.toString().trim() || "",
    education,
    workExperience,
    skills,
  };
};

const renderPreview = (data) => {
  const sections = [];

  const name = data.name || "Your Name";
  const contact = [];
  if (data.email) contact.push(data.email);
  if (data.phone) contact.push(data.phone);

  sections.push(`<h1>${escapeHtml(name)}</h1>`);
  if (contact.length) {
    sections.push(`<p>${escapeHtml(contact.join(" | "))}</p>`);
  }

  if (data.summary) {
    sections.push(`<h3>Summary</h3><p>${escapeHtml(data.summary)}</p>`);
  }

  if (data.education?.length) {
    sections.push(`<h3>Education</h3>`);
    sections.push("<ul>");
    data.education.forEach((edu) => {
      const line = [];
      if (edu.degree) line.push(escapeHtml(edu.degree));
      if (edu.institution) line.push(escapeHtml(edu.institution));
      const dateRange = [edu.start, edu.end].filter(Boolean).join(" – ");
      const suffix = dateRange ? ` (${escapeHtml(dateRange)})` : "";
      sections.push(`<li>${line.join(" | ")}${suffix}</li>`);
    });
    sections.push("</ul>");
  }

  if (data.workExperience?.length) {
    sections.push(`<h3>Work Experience</h3>`);
    sections.push("<ul>");
    data.workExperience.forEach((job) => {
      const title = [job.position, job.company].filter(Boolean).join(" | ");
      const dateRange = [job.start, job.end].filter(Boolean).join(" – ");
      sections.push(`<li><strong>${escapeHtml(title)}</strong>${dateRange ? ` <span class='subtitle'>${escapeHtml(dateRange)}</span>` : ""}`);
      if (job.responsibilities?.length) {
        sections.push("<ul>");
        job.responsibilities.forEach((resp) => {
          sections.push(`<li>${escapeHtml(resp)}</li>`);
        });
        sections.push("</ul>");
      }
      sections.push("</li>");
    });
    sections.push("</ul>");
  }

  if (data.skills?.length) {
    sections.push(`<h3>Skills</h3><p>${escapeHtml(data.skills.join(", "))}</p>`);
  }

  dom.preview.innerHTML = sections.join("");
};

const escapeHtml = (text) => {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
};

const persistState = (data) => {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (e) {
    // ignore storage errors (e.g. private mode)
  }
};

const loadState = () => {
  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
};

const createEducationItem = (data = {}) => {
  const container = document.createElement("div");
  container.className = "education-item";

  container.innerHTML = `
    <div class="field-group">
      <label>Institution</label>
      <input name="institution" type="text" value="${escapeHtml(data.institution || "")}" placeholder="e.g. University of Example" />
    </div>
    <div class="field-group">
      <label>Degree</label>
      <input name="degree" type="text" value="${escapeHtml(data.degree || "")}" placeholder="e.g. B.Sc. Computer Science" />
    </div>
    <div class="field-group split">
      <div>
        <label>Start</label>
        <input name="edu-start" type="month" value="${escapeHtml(data.start || "")}" />
      </div>
      <div>
        <label>End</label>
        <input name="edu-end" type="month" value="${escapeHtml(data.end || "")}" />
      </div>
    </div>
    <button type="button" class="secondary small remove-item">Remove</button>
  `;

  const removeButton = container.querySelector(".remove-item");
  removeButton.addEventListener("click", () => {
    container.remove();
    refreshPreview();
  });

  return container;
};

const createWorkItem = (data = {}) => {
  const container = document.createElement("div");
  container.className = "work-item";

  container.innerHTML = `
    <div class="field-group">
      <label>Company</label>
      <input name="company" type="text" value="${escapeHtml(data.company || "")}" placeholder="e.g. Example Inc." />
    </div>
    <div class="field-group">
      <label>Position</label>
      <input name="position" type="text" value="${escapeHtml(data.position || "")}" placeholder="e.g. Software Engineer" />
    </div>
    <div class="field-group split">
      <div>
        <label>Start</label>
        <input name="work-start" type="month" value="${escapeHtml(data.start || "")}" />
      </div>
      <div>
        <label>End</label>
        <input name="work-end" type="month" value="${escapeHtml(data.end || "")}" />
      </div>
    </div>
    <div class="field-group">
      <label>Responsibilities (one per line)</label>
      <textarea name="responsibilities" placeholder="- Led development of...">${escapeHtml((data.responsibilities || []).join("\n"))}</textarea>
    </div>
    <button type="button" class="secondary small remove-item">Remove</button>
  `;

  const removeButton = container.querySelector(".remove-item");
  removeButton.addEventListener("click", () => {
    container.remove();
    refreshPreview();
  });

  return container;
};

const addSkillChip = (skill) => {
  const trimmed = skill.trim();
  if (!trimmed) return;

  // prevent duplicates
  const existing = Array.from(dom.skillsList.querySelectorAll(".chip")).map((node) => node.dataset.value.toLowerCase());
  if (existing.includes(trimmed.toLowerCase())) return;

  const chip = document.createElement("div");
  chip.className = "chip";
  chip.dataset.value = trimmed;
  chip.innerHTML = `${escapeHtml(trimmed)} <button type="button" aria-label="Remove ${escapeHtml(trimmed)}">×</button>`;

  const button = chip.querySelector("button");
  button.addEventListener("click", () => {
    chip.remove();
    refreshPreview();
  });

  dom.skillsList.appendChild(chip);
  refreshPreview();
};

const populateForm = (data) => {
  if (!data) return;

  dom.form.name.value = data.name || "";
  dom.form.email.value = data.email || "";
  dom.form.phone.value = data.phone || "";
  dom.form.summary.value = data.summary || "";

  dom.educationList.innerHTML = "";
  (data.education || []).forEach((edu) => dom.educationList.appendChild(createEducationItem(edu)));
  if (!data.education || !data.education.length) {
    dom.educationList.appendChild(createEducationItem());
  }

  dom.workList.innerHTML = "";
  (data.workExperience || []).forEach((job) => dom.workList.appendChild(createWorkItem(job)));
  if (!data.workExperience || !data.workExperience.length) {
    dom.workList.appendChild(createWorkItem());
  }

  dom.skillsList.innerHTML = "";
  (data.skills || []).forEach((skill) => addSkillChip(skill));
};

const refreshPreview = () => {
  const data = getFormData();
  renderPreview(data);
  persistState(data);
};

const validateForm = () => {
  clearErrors();
  const data = getFormData();
  let valid = true;

  if (!data.name) {
    createFieldError("name", "Name is required");
    valid = false;
  }

  if (data.email && !validateEmail(data.email)) {
    createFieldError("email", "Enter a valid email address");
    valid = false;
  }

  if (data.phone && !validatePhone(data.phone)) {
    createFieldError("phone", "Enter a valid phone number");
    valid = false;
  }

  return valid;
};

const init = () => {
  const saved = loadState();
  populateForm(saved || {});
  refreshPreview();

  dom.addEducation.addEventListener("click", () => {
    dom.educationList.appendChild(createEducationItem());
  });

  dom.addWork.addEventListener("click", () => {
    dom.workList.appendChild(createWorkItem());
  });

  dom.addSkill.addEventListener("click", () => {
    addSkillChip(dom.skillInput.value);
    dom.skillInput.value = "";
  });

  dom.skillInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      addSkillChip(dom.skillInput.value);
      dom.skillInput.value = "";
    }
  });

  dom.form.addEventListener("input", () => {
    refreshPreview();
  });

  dom.form.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!validateForm()) {
      return;
    }

    refreshPreview();
    dom.preview.scrollIntoView({ behavior: "smooth" });
  });

  dom.printBtn.addEventListener("click", () => {
    if (!validateForm()) {
      return;
    }
    window.print();
  });
};

window.addEventListener("DOMContentLoaded", init);
