const baseFields = [
  { id: "fullName", label: "Full Name", type: "text", value: "" },
  { id: "age", label: "Age", type: "number", value: "" },
  { id: "height", label: "Height", type: "text", value: "" },
  { id: "religion", label: "Religion", type: "text", value: "" },
  { id: "education", label: "Education", type: "text", value: "" },
  { id: "occupation", label: "Occupation", type: "text", value: "" },
  { id: "contact", label: "Contact Number", type: "text", value: "" },
  { id: "about", label: "About Me", type: "textarea", value: "", fullWidth: true },
];

let formFields = structuredClone(baseFields);

const form = document.getElementById("biodataForm");
const templatePreview = document.getElementById("templatePreview");
const customLabel = document.getElementById("customLabel");
const customType = document.getElementById("customType");

function renderTemplates() {
  const templateList = document.getElementById("templateList");
  templateList.innerHTML = `
    <div class="template-item"><strong>Classic</strong><p>Simple clean biodata for families.</p></div>
    <div class="template-item"><strong>Modern</strong><p>Professional style with a minimal layout.</p></div>
    <div class="template-item"><strong>Detailed</strong><p>Extended format for complete background.</p></div>
  `;
}

function createInput(field) {
  if (field.type === "textarea") {
    const textarea = document.createElement("textarea");
    textarea.rows = 3;
    textarea.value = field.value;
    return textarea;
  }

  const input = document.createElement("input");
  input.type = field.type;
  input.value = field.value;
  return input;
}

function renderForm() {
  form.innerHTML = "";

  formFields.forEach((field) => {
    const wrapper = document.createElement("div");
    wrapper.className = `field ${field.fullWidth ? "full" : ""}`.trim();

    const label = document.createElement("label");
    label.textContent = field.label;

    const input = createInput(field);
    input.name = field.id;
    input.placeholder = `Enter ${field.label.toLowerCase()}`;

    input.addEventListener("input", (event) => {
      field.value = event.target.value;
      updatePreview();
      updateDashboard();
    });

    wrapper.append(label, input);
    form.appendChild(wrapper);
  });

  updateDashboard();
  updatePreview();
}

function updateDashboard() {
  const completed = formFields.filter((field) => String(field.value).trim()).length;
  const percentage = Math.round((completed / formFields.length) * 100) || 0;
  const customFields = formFields.length - baseFields.length;

  document.getElementById("fieldCount").textContent = String(formFields.length);
  document.getElementById("customCount").textContent = String(customFields);
  document.getElementById("completionStatus").textContent = `${percentage}%`;
}

function updatePreview() {
  templatePreview.innerHTML = "";

  formFields.forEach((field) => {
    if (!String(field.value).trim()) return;

    const row = document.createElement("div");
    row.className = "preview-row";
    row.innerHTML = `<strong>${field.label}</strong><span>${field.value}</span>`;
    templatePreview.appendChild(row);
  });

  if (!templatePreview.innerHTML) {
    templatePreview.innerHTML = "<p>Fill the form to see your biodata template preview.</p>";
  }
}

function addCustomField() {
  const label = customLabel.value.trim();
  const type = customType.value;

  if (!label) return;

  const id = `${label.toLowerCase().replace(/[^a-z0-9]+/g, "_")}_${Date.now()}`;
  formFields.push({ id, label, type, value: "", fullWidth: type === "textarea" });
  customLabel.value = "";
  renderForm();
}

function resetForm() {
  formFields = structuredClone(baseFields);
  renderForm();
}

document.getElementById("addFieldBtn").addEventListener("click", addCustomField);
document.getElementById("resetForm").addEventListener("click", resetForm);

renderTemplates();
renderForm();
