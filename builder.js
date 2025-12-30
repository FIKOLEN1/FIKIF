let firstNameInput, lastNameInput, titleInput, summaryInput;
let emailInput, phoneInput, addressInput, birthPlaceInput, nationalityInput, facebookInput;
let birthDayInput, birthMonthInput, birthYearInput, genderInput;
let cvName, cvTitle, cvSummary, cvExperience, cvEducation, cvSkills, cvLanguages, cvHobbies;
let cvCourses, cvProjects, cvVolunteer, cvReferences;
let uploadImage, avatar;

// Default Data in Multiple Languages
const defaultData = {
  ar: {
    firstName: "فاروق",
    lastName: "نفطي",
    title: "مدير عام",
    summary: "مدير مشاريع ذو خبرة واسعة تزيد عن 15 عاماً من الخبرة في إدارة مشاريع البنية التحتية الكبرى والتنمية المدنية",
    nationality: "الجزائرية",
    address: "الجزائر، وهران",
    experience: [
      {
        id: 1,
        title: "مدير",
        company: "أرامكو للصناعات النفطية",
        startDate: "1968",
        endDate: "1972",
        description: "أنشطة التسويق المتنوعة: أدرى تقييمات العملاء، فحص وتدريب الموظفين الجدد"
      }
    ],
    education: [
      {
        id: 1,
        degree: "درجة الماجستير",
        institution: "جامعة الملك عبدالعزيز، جدة",
        year: "2012 - 2013",
        details: "الإدارة العامة التنفيذية (EMPA) - الدرجة العلمية: (4.93 / 5.00)"
      },
      {
        id: 2,
        degree: "بكالوريوس",
        institution: "جامعة الملك فهد للبترول والمعادن",
        year: "1995 - 1999",
        details: "هندسة كيميائية تطبيقية"
      }
    ],
    skills: [
      { id: 1, name: "التزام وعمل بجدية" },
      { id: 2, name: "الاجتماعية" },
      { id: 3, name: "القدرة على العمل بشكل منفرد أو ضمن فريق عمل" },
      { id: 4, name: "الاهتمام بالتفاصيل وفقرات تنظيمية عالية" }
    ],
    languages: [
      { id: 1, name: "العربية", level: "★★★★★★" },
      { id: 2, name: "الإنجليزية", level: "★★★★☆☆" }
    ],
    hobbies: [
      { id: 1, name: "كرة القدم" },
      { id: 2, name: "السفر" }
    ]
  },
  en: {
    firstName: "Farouk",
    lastName: "Nafti",
    title: "General Manager",
    summary: "Project Manager with extensive experience of over 15 years in managing major infrastructure projects and urban development",
    nationality: "Algerian",
    address: "Algeria, Oran",
    experience: [
      {
        id: 1,
        title: "Manager",
        company: "Aramco Oil Industries",
        startDate: "1968",
        endDate: "1972",
        description: "Various marketing activities: conducted customer assessments, screened and trained new employees"
      }
    ],
    education: [
      {
        id: 1,
        degree: "Master's Degree",
        institution: "King Abdulaziz University, Jeddah",
        year: "2012 - 2013",
        details: "Executive Public Administration (EMPA) - Grade: (4.93 / 5.00)"
      },
      {
        id: 2,
        degree: "Bachelor's Degree",
        institution: "King Fahd University of Petroleum and Minerals",
        year: "1995 - 1999",
        details: "Applied Chemical Engineering"
      }
    ],
    skills: [
      { id: 1, name: "Commitment and hard work" },
      { id: 2, name: "Social skills" },
      { id: 3, name: "Ability to work independently or within a team" },
      { id: 4, name: "Attention to detail and high organizational skills" }
    ],
    languages: [
      { id: 1, name: "Arabic", level: "★★★★★★" },
      { id: 2, name: "English", level: "★★★★☆☆" }
    ],
    hobbies: [
      { id: 1, name: "Football" },
      { id: 2, name: "Traveling" }
    ]
  },
  fr: {
    firstName: "Farouk",
    lastName: "Nafti",
    title: "Directeur Général",
    summary: "Chef de projet avec une vaste expérience de plus de 15 ans dans la gestion de grands projets d'infrastructure et de développement urbain",
    nationality: "Algérienne",
    address: "Algérie, Oran",
    experience: [
      {
        id: 1,
        title: "Directeur",
        company: "Aramco Oil Industries",
        startDate: "1968",
        endDate: "1972",
        description: "Diverses activités de marketing : réalisation d'évaluations clients, sélection et formation des nouveaux employés"
      }
    ],
    education: [
      {
        id: 1,
        degree: "Master",
        institution: "Université King Abdulaziz, Djeddah",
        year: "2012 - 2013",
        details: "Administration Publique Exécutive (EMPA) - Note : (4.93 / 5.00)"
      },
      {
        id: 2,
        degree: "Licence",
        institution: "Université King Fahd du Pétrole et des Minéraux",
        year: "1995 - 1999",
        details: "Génie Chimique Appliqué"
      }
    ],
    skills: [
      { id: 1, name: "Engagement et travail acharné" },
      { id: 2, name: "Compétences sociales" },
      { id: 3, name: "Capacité à travailler de manière indépendante ou en équipe" },
      { id: 4, name: "Attention aux détails et grandes capacités d'organisation" }
    ],
    languages: [
      { id: 1, name: "Arabe", level: "★★★★★★" },
      { id: 2, name: "Anglais", level: "★★★★☆☆" }
    ],
    hobbies: [
      { id: 1, name: "Football" },
      { id: 2, name: "Voyage" }
    ]
  }
};

const uiTranslations = {
  ar: {
    summary: "الملخص المهني",
    personal_info: "المعلومات الشخصية والتواصل",
    first_name: "الاسم الأول",
    last_name: "الكنية / اسم العائلة",
    job_title: "المسمى الوظيفي",
    summary_label: "الملخص المهني / النبذة الشخصية",
    phone: "رقم الهاتف",
    email: "البريد الإلكتروني",
    address: "العنوان / المقر",
    birth_date: "تاريخ الميلاد",
    day: "يوم",
    month: "شهر",
    year: "سنة",
    gender: "الجنس",
    select: "-- اختر --",
    male: "ذكر",
    female: "أنثى",
    nationality: "الجنسية",
    birth_place: "مكان الميلاد",
    facebook: "حساب للتواصل",
    social_links: "روابط التواصل الاجتماعي",
    add_social: "إضافة رابط",
    social_platform: "المنصة (مثلاً: واتساب، فيسبوك)",
    social_value: "الرابط أو الرقم",
    experience: "الخبرات العملية",
    add_experience: "إضافة خبرة",
    education: "المؤهلات الأكاديمية",
    add_education: "إضافة تعليم",
    courses: "الدورات التدريبية والشهادات",
    add_course: "إضافة دورة",
    skills: "المهارات المهنية",
    add_skill: "إضافة مهارة",
    languages: "اللغات",
    add_language: "إضافة لغة",
    hobbies: "الهوايات والاهتمامات",
    add_hobby: "إضافة هواية",
    projects: "المشاريع",
    add_project: "إضافة مشروع",
    volunteer: "التطوع والعمل الاجتماعي",
    add_volunteer: "إضافة عمل تطوعي",
    references: "المراجع",
    add_reference: "إضافة مرجع",
    download_pdf: "تحميل PDF",
    back: "العودة",
    placeholder_name: "اسمك هنا",
    placeholder_title: "المسمى الوظيفي",
    delete: "حذف",
    lang_native: "اللغة الأم",
    lang_excellent: "ممتاز",
    lang_very_good: "جيد جداً",
    lang_good: "جيد",
    lang_intermediate: "متوسط",
    lang_beginner: "مبتدئ"
  },
  en: {
    summary: "Professional Summary",
    personal_info: "Personal Info & Contact",
    first_name: "First Name",
    last_name: "Last Name",
    job_title: "Job Title",
    summary_label: "Professional Summary",
    phone: "Phone Number",
    email: "Email Address",
    address: "Address / Location",
    birth_date: "Birth Date",
    day: "Day",
    month: "Month",
    year: "Year",
    gender: "Gender",
    select: "-- Select --",
    male: "Male",
    female: "Female",
    nationality: "Nationality",
    birth_place: "Birth Place",
    facebook: "Contact Account",
    social_links: "Social Media & Links",
    add_social: "Add Link",
    social_platform: "Platform (e.g. WhatsApp, LinkedIn)",
    social_value: "Link or Number",
    experience: "Work Experience",
    add_experience: "Add Experience",
    education: "Education",
    add_education: "Add Education",
    courses: "Training & Certificates",
    add_course: "Add Course",
    skills: "Professional Skills",
    add_skill: "Add Skill",
    languages: "Languages",
    add_language: "Add Language",
    hobbies: "Hobbies",
    add_hobby: "Add Hobby",
    projects: "Projects",
    add_project: "Add Project",
    volunteer: "Volunteer Work",
    add_volunteer: "Add Volunteer",
    references: "References",
    add_reference: "Add Reference",
    download_pdf: "Download PDF",
    back: "Back",
    placeholder_name: "Your Name",
    placeholder_title: "Job Title",
    delete: "Delete",
    lang_native: "Native",
    lang_excellent: "Excellent",
    lang_very_good: "Very Good",
    lang_good: "Good",
    lang_intermediate: "Intermediate",
    lang_beginner: "Beginner"
  },
  fr: {
    summary: "Résumé Professionnel",
    personal_info: "Infos Personnelles & Contact",
    first_name: "Prénom",
    last_name: "Nom de famille",
    job_title: "Titre du poste",
    summary_label: "Résumé Professionnel",
    phone: "Numéro de téléphone",
    email: "Adresse e-mail",
    address: "Adresse / Lieu",
    birth_date: "Date de naissance",
    day: "Jour",
    month: "Mois",
    year: "Année",
    gender: "Genre",
    select: "-- Sélectionner --",
    male: "Homme",
    female: "Femme",
    nationality: "Nationalité",
    birth_place: "Lieu de naissance",
    facebook: "Compte de contact",
    social_links: "Réseaux Sociaux & Liens",
    add_social: "Ajouter un lien",
    social_platform: "Plateforme (ex: WhatsApp, LinkedIn)",
    social_value: "Lien ou Numéro",
    experience: "Expérience Professionnelle",
    add_experience: "Ajouter Expérience",
    education: "Éducation",
    add_education: "Ajouter Éducation",
    courses: "Formations & Certificats",
    add_course: "Ajouter Formation",
    skills: "Compétences Professionnelles",
    add_skill: "Ajouter Compétence",
    languages: "Langues",
    add_language: "Ajouter Langue",
    hobbies: "Loisirs",
    add_hobby: "Ajouter Loisir",
    projects: "Projets",
    add_project: "Ajouter Projet",
    volunteer: "Bénévolat",
    add_volunteer: "Ajouter Bénévolat",
    references: "Références",
    add_reference: "Ajouter Référence",
    download_pdf: "Télécharger PDF",
    back: "Retour",
    placeholder_name: "Votre Nom",
    placeholder_title: "Titre du poste",
    delete: "Supprimer",
    lang_native: "Langue maternelle",
    lang_excellent: "Excellent",
    lang_very_good: "Très bien",
    lang_good: "Bien",
    lang_intermediate: "Intermédiaire",
    lang_beginner: "Débutant"
  }
};

// Data Storage
let cvData = {
  firstName: "",
  lastName: "",
  title: "",
  summary: "",
  email: "xxxxxxx@hotmail.com",
  phone: "+2130000000000",
  address: "",
  birthPlace: "",
  birthDay: "",
  birthMonth: "",
  birthYear: "",
  gender: "",
  nationality: "",
  facebook: "",
  socialLinks: [],
  avatar: "",
  template: "template-1",
  experience: [],
  education: [],
  courses: [],
  skills: [],
  languages: [],
  hobbies: [],
  projects: [],
  volunteer: [],
  references: []
};

// Initialize on page load
function initializeElements() {
  firstNameInput = document.getElementById("firstName");
  lastNameInput = document.getElementById("lastName");
  titleInput = document.getElementById("title");
  summaryInput = document.getElementById("summary");
  emailInput = document.getElementById("email");
  phoneInput = document.getElementById("phone");
  addressInput = document.getElementById("address");
  birthPlaceInput = document.getElementById("birthPlace");
  nationalityInput = document.getElementById("nationality");
  // facebookInput removed in favor of socialLinks
  birthDayInput = document.getElementById("birthDay");
  birthMonthInput = document.getElementById("birthMonth");
  birthYearInput = document.getElementById("birthYear");
  genderInput = document.getElementById("gender");
  
  cvName = document.getElementById("cv-name");
  cvTitle = document.getElementById("cv-title");
  cvSummary = document.getElementById("cv-summary");
  cvExperience = document.getElementById("cv-experience");
  cvEducation = document.getElementById("cv-education");
  cvSkills = document.getElementById("cv-skills");
  cvLanguages = document.getElementById("cv-languages");
  cvHobbies = document.getElementById("cv-hobbies");
  cvCourses = document.getElementById("cv-courses");
  cvProjects = document.getElementById("cv-projects");
  cvVolunteer = document.getElementById("cv-volunteer");
  cvReferences = document.getElementById("cv-references");
  uploadImage = document.getElementById("uploadImage");
  avatar = document.getElementById("avatar");

  // Add Event Listeners
  [firstNameInput, lastNameInput, titleInput, summaryInput, emailInput, phoneInput, addressInput, birthPlaceInput, nationalityInput, birthDayInput, birthMonthInput, birthYearInput, genderInput].forEach(input => {
    if (input) input.addEventListener("input", updateCV);
  });

  if (uploadImage) {
    uploadImage.addEventListener("change", handleImageUpload);
  }
}

function updateCV() {
  cvData.firstName = firstNameInput.value;
  cvData.lastName = lastNameInput.value;
  cvData.title = titleInput.value;
  cvData.summary = summaryInput.value;
  cvData.email = emailInput.value;
  cvData.phone = phoneInput.value;
  cvData.address = addressInput.value;
  cvData.birthPlace = birthPlaceInput.value;
  cvData.birthDay = birthDayInput.value;
  cvData.birthMonth = birthMonthInput.value;
  cvData.birthYear = birthYearInput.value;
  cvData.gender = genderInput.value;
  cvData.nationality = nationalityInput.value;

  updateName();
  updateTitle();
  updateSummary();
  renderContactPreview();
  save();
}

function updateName() {
  const lang = localStorage.getItem('cv_fiko_lang') || 'en';
  cvName.innerText = `${cvData.firstName} ${cvData.lastName}`.trim() || uiTranslations[lang].placeholder_name;
}

function updateTitle() {
  const lang = localStorage.getItem('cv_fiko_lang') || 'en';
  cvTitle.innerText = cvData.title || uiTranslations[lang].placeholder_title;
}

function updateSummary() {
  // Ensure summary is never undefined or null or the string "undefined"
  let summaryText = cvData.summary;
  if (summaryText === undefined || summaryText === null || summaryText === "undefined") {
    summaryText = "";
  }
  if (cvSummary) cvSummary.innerText = summaryText;
  if (summaryInput) summaryInput.value = summaryText;
}

function renderContactPreview() {
  const sidebar = document.getElementById("cv-contact-sidebar");
  if (!sidebar) return;
  
  let html = "";
  if (cvData.phone) html += `<div class="contact-item"><i class="fas fa-phone"></i> <span>${cvData.phone}</span></div>`;
  if (cvData.email) html += `<div class="contact-item"><i class="fas fa-envelope"></i> <span>${cvData.email}</span></div>`;
  if (cvData.address) html += `<div class="contact-item"><i class="fas fa-map-marker-alt"></i> <span>${cvData.address}</span></div>`;
  if (cvData.birthDay && cvData.birthMonth && cvData.birthYear) {
    html += `<div class="contact-item"><i class="fas fa-calendar"></i> <span>${cvData.birthDay}/${cvData.birthMonth}/${cvData.birthYear}</span></div>`;
  }
  if (cvData.gender) {
    const lang = localStorage.getItem('cv_fiko_lang') || 'en';
    let genderText = cvData.gender;
    if (cvData.gender === 'Male') genderText = uiTranslations[lang].male;
    if (cvData.gender === 'Female') genderText = uiTranslations[lang].female;
    html += `<div class="contact-item"><i class="fas fa-venus-mars"></i> <span>${genderText}</span></div>`;
  }
  if (cvData.nationality) html += `<div class="contact-item"><i class="fas fa-flag"></i> <span>${cvData.nationality}</span></div>`;
  if (cvData.birthPlace) html += `<div class="contact-item"><i class="fas fa-baby"></i> <span>${cvData.birthPlace}</span></div>`;
  
  if (cvData.socialLinks && cvData.socialLinks.length > 0) {
    cvData.socialLinks.forEach(link => {
      if (link.value) {
        let icon = "fa-link";
        const platform = link.platform.toLowerCase();
        if (platform.includes("facebook") || platform.includes("فيسبوك")) icon = "fab fa-facebook";
        else if (platform.includes("whatsapp") || platform.includes("واتساب") || platform.includes("واتس")) icon = "fab fa-whatsapp";
        else if (platform.includes("linkedin") || platform.includes("لينكد")) icon = "fab fa-linkedin";
        else if (platform.includes("twitter") || platform.includes("تويتر") || platform.includes("x")) icon = "fab fa-x-twitter";
        else if (platform.includes("instagram") || platform.includes("انستغرام") || platform.includes("انستا")) icon = "fab fa-instagram";
        else if (platform.includes("telegram") || platform.includes("تلغرام") || platform.includes("تليجرام")) icon = "fab fa-telegram";
        
        html += `<div class="contact-item"><i class="${icon}"></i> <span>${link.value}</span></div>`;
      }
    });
  }
  
  sidebar.innerHTML = html;
}

// Social Links Functions
function addSocialLink() {
  const id = Date.now();
  if (!cvData.socialLinks) cvData.socialLinks = [];
  cvData.socialLinks.push({ id, platform: "", value: "" });
  renderSocialLinks();
  save();
}

function removeSocialLink(id) {
  cvData.socialLinks = cvData.socialLinks.filter(link => link.id !== id);
  renderSocialLinks();
  renderContactPreview();
  save();
}

function updateSocialLink(id, field, value) {
  const link = cvData.socialLinks.find(item => item.id === id);
  if (link) link[field] = value;
  renderContactPreview();
  save();
}

function renderSocialLinks() {
  const list = document.getElementById("socialLinksList");
  if (!list) return;
  const lang = localStorage.getItem('cv_fiko_lang') || 'en';
  const t = uiTranslations[lang];
  list.innerHTML = "";
  
  if (!cvData.socialLinks) cvData.socialLinks = [];
  
  cvData.socialLinks.forEach(link => {
    const div = document.createElement("div");
    div.className = "form-item social-link-item";
    div.style.marginBottom = "10px";
    div.style.padding = "10px";
    div.style.background = "#f9f9f9";
    div.style.borderRadius = "5px";
    div.style.border = "1px solid #eee";
    
    div.innerHTML = `
      <div style="display: flex; gap: 10px; margin-bottom: 5px;">
        <input type="text" placeholder="${t.social_platform}" value="${link.platform}" oninput="updateSocialLink(${link.id}, 'platform', this.value)" style="flex: 1;">
        <button class="btn-remove" onclick="removeSocialLink(${link.id})" style="width: auto; padding: 0 10px;"><i class="fas fa-trash"></i></button>
      </div>
      <input type="text" placeholder="${t.social_value}" value="${link.value}" oninput="updateSocialLink(${link.id}, 'value', this.value)">
    `;
    list.appendChild(div);
  });
}

// Experience Functions
function addExperience() {
  const id = Date.now();
  cvData.experience.push({ id, title: "", company: "", startDate: "", endDate: "", description: "" });
  renderExperience();
  save();
}

function removeExperience(id) {
  cvData.experience = cvData.experience.filter(exp => exp.id !== id);
  renderExperience();
  save();
}

function renderExperience() {
  const list = document.getElementById("experienceList");
  const lang = localStorage.getItem('cv_fiko_lang') || 'en';
  list.innerHTML = "";
  cvData.experience.forEach(exp => {
    const div = document.createElement("div");
    div.className = "form-item";
    div.innerHTML = `
      <input type="text" placeholder="${uiTranslations[lang].job_title}" value="${exp.title}" oninput="updateExp(${exp.id}, 'title', this.value)">
      <input type="text" placeholder="Company" value="${exp.company}" oninput="updateExp(${exp.id}, 'company', this.value)">
      <div class="date-inputs">
        <input type="text" placeholder="Start" value="${exp.startDate}" oninput="updateExp(${exp.id}, 'startDate', this.value)">
        <input type="text" placeholder="End" value="${exp.endDate}" oninput="updateExp(${exp.id}, 'endDate', this.value)">
      </div>
      <textarea placeholder="Description" oninput="updateExp(${exp.id}, 'description', this.value)">${exp.description}</textarea>
      <button class="btn-remove" onclick="removeExperience(${exp.id})"><i class="fas fa-trash"></i> ${uiTranslations[lang].delete}</button>
    `;
    list.appendChild(div);
  });

  cvExperience.innerHTML = "";
  cvData.experience.forEach(exp => {
    const div = document.createElement("div");
    div.className = "cv-item";
    div.innerHTML = `
      <div class="cv-item-header">
        <strong>${exp.title}</strong>
        <span>${exp.startDate} - ${exp.endDate}</span>
      </div>
      <div class="cv-item-sub">${exp.company}</div>
      <p>${exp.description}</p>
    `;
    cvExperience.appendChild(div);
  });
  
  toggleSectionVisibility('experienceSection', cvData.experience.length > 0);
}

function updateExp(id, field, value) {
  const exp = cvData.experience.find(item => item.id === id);
  if (exp) exp[field] = value;
  renderExperience();
  save();
}

// Education Functions
function addEducation() {
  const id = Date.now();
  cvData.education.push({ id, degree: "", institution: "", year: "", details: "" });
  renderEducation();
  save();
}

function removeEducation(id) {
  cvData.education = cvData.education.filter(edu => edu.id !== id);
  renderEducation();
  save();
}

function renderEducation() {
  const list = document.getElementById("educationList");
  const lang = localStorage.getItem('cv_fiko_lang') || 'en';
  list.innerHTML = "";
  cvData.education.forEach(edu => {
    const div = document.createElement("div");
    div.className = "form-item";
    div.innerHTML = `
      <input type="text" placeholder="Degree" value="${edu.degree}" oninput="updateEdu(${edu.id}, 'degree', this.value)">
      <input type="text" placeholder="Institution" value="${edu.institution}" oninput="updateEdu(${edu.id}, 'institution', this.value)">
      <input type="text" placeholder="Year" value="${edu.year}" oninput="updateEdu(${edu.id}, 'year', this.value)">
      <textarea placeholder="Details" oninput="updateEdu(${edu.id}, 'details', this.value)">${edu.details}</textarea>
      <button class="btn-remove" onclick="removeEducation(${edu.id})"><i class="fas fa-trash"></i> ${uiTranslations[lang].delete}</button>
    `;
    list.appendChild(div);
  });

  cvEducation.innerHTML = "";
  cvData.education.forEach(edu => {
    const div = document.createElement("div");
    div.className = "cv-item";
    div.innerHTML = `
      <div class="cv-item-header">
        <strong>${edu.degree}</strong>
        <span>${edu.year}</span>
      </div>
      <div class="cv-item-sub">${edu.institution}</div>
      <p>${edu.details}</p>
    `;
    cvEducation.appendChild(div);
  });
  
  toggleSectionVisibility('educationSection', cvData.education.length > 0);
}

function updateEdu(id, field, value) {
  const edu = cvData.education.find(item => item.id === id);
  if (edu) edu[field] = value;
  renderEducation();
  save();
}

// Courses Functions
function addCourse() {
  const id = Date.now();
  cvData.courses.push({ id, name: "", provider: "", year: "" });
  renderCourses();
  save();
}

function removeCourse(id) {
  cvData.courses = cvData.courses.filter(c => c.id !== id);
  renderCourses();
  save();
}

function renderCourses() {
  const list = document.getElementById("coursesList");
  const lang = localStorage.getItem('cv_fiko_lang') || 'en';
  list.innerHTML = "";
  cvData.courses.forEach(c => {
    const div = document.createElement("div");
    div.className = "form-item";
    div.innerHTML = `
      <input type="text" placeholder="Course Name" value="${c.name}" oninput="updateCourse(${c.id}, 'name', this.value)">
      <input type="text" placeholder="Provider" value="${c.provider}" oninput="updateCourse(${c.id}, 'provider', this.value)">
      <input type="text" placeholder="Year" value="${c.year}" oninput="updateCourse(${c.id}, 'year', this.value)">
      <button class="btn-remove" onclick="removeCourse(${c.id})"><i class="fas fa-trash"></i> ${uiTranslations[lang].delete}</button>
    `;
    list.appendChild(div);
  });

  cvCourses.innerHTML = "";
  cvData.courses.forEach(c => {
    const div = document.createElement("div");
    div.className = "cv-item";
    div.innerHTML = `
      <div class="cv-item-header">
        <strong>${c.name}</strong>
        <span>${c.year}</span>
      </div>
      <div class="cv-item-sub">${c.provider}</div>
    `;
    cvCourses.appendChild(div);
  });
  
  toggleSectionVisibility('coursesSection', cvData.courses.length > 0);
}

function updateCourse(id, field, value) {
  const c = cvData.courses.find(item => item.id === id);
  if (c) c[field] = value;
  renderCourses();
  save();
}

// Skills Functions
function addSkill() {
  const id = Date.now();
  cvData.skills.push({ id, name: "" });
  renderSkills();
  save();
}

function removeSkill(id) {
  cvData.skills = cvData.skills.filter(s => s.id !== id);
  renderSkills();
  save();
}

function renderSkills() {
  const list = document.getElementById("skillsList");
  const lang = localStorage.getItem('cv_fiko_lang') || 'en';
  list.innerHTML = "";
  cvData.skills.forEach(s => {
    const div = document.createElement("div");
    div.className = "form-item-inline";
    div.innerHTML = `
      <input type="text" placeholder="Skill" value="${s.name}" oninput="updateSkill(${s.id}, this.value)">
      <button class="btn-remove-small" onclick="removeSkill(${s.id})"><i class="fas fa-times"></i></button>
    `;
    list.appendChild(div);
  });

  cvSkills.innerHTML = "";
  const tags = document.createElement("div");
  tags.className = "skills-tags";
  cvData.skills.forEach(s => {
    const span = document.createElement("span");
    span.className = "skill-tag";
    span.innerText = s.name;
    tags.appendChild(span);
  });
  cvSkills.appendChild(tags);
  
  toggleSectionVisibility('skillsSection', cvData.skills.length > 0);
}

function updateSkill(id, value) {
  const s = cvData.skills.find(item => item.id === id);
  if (s) s.name = value;
  renderSkills();
  save();
}

// Languages Functions
function addLanguage() {
  const id = Date.now();
  cvData.languages.push({ id, name: "", level: "★★★★★★" });
  renderLanguages();
  save();
}

function removeLanguage(id) {
  cvData.languages = cvData.languages.filter(l => l.id !== id);
  renderLanguages();
  save();
}

function renderLanguages() {
  const list = document.getElementById("languagesList");
  const lang = localStorage.getItem('cv_fiko_lang') || 'en';
  list.innerHTML = "";
  cvData.languages.forEach(l => {
    const div = document.createElement("div");
    div.className = "form-item-inline";
    div.innerHTML = `
      <input type="text" placeholder="Language" value="${l.name}" oninput="updateLang(${l.id}, 'name', this.value)">
      <select onchange="updateLang(${l.id}, 'level', this.value)">
        <option value="★☆☆☆☆☆" ${l.level === '★☆☆☆☆☆' ? 'selected' : ''}>${uiTranslations[lang].lang_beginner}</option>
        <option value="★★☆☆☆☆" ${l.level === '★★☆☆☆☆' ? 'selected' : ''}>${uiTranslations[lang].lang_intermediate}</option>
        <option value="★★★☆☆☆" ${l.level === '★★★☆☆☆' ? 'selected' : ''}>${uiTranslations[lang].lang_good}</option>
        <option value="★★★★☆☆" ${l.level === '★★★★☆☆' ? 'selected' : ''}>${uiTranslations[lang].lang_very_good}</option>
        <option value="★★★★★☆" ${l.level === '★★★★★☆' ? 'selected' : ''}>${uiTranslations[lang].lang_excellent}</option>
        <option value="★★★★★★" ${l.level === '★★★★★★' ? 'selected' : ''}>${uiTranslations[lang].lang_native}</option>
      </select>
      <button class="btn-remove-small" onclick="removeLanguage(${l.id})"><i class="fas fa-times"></i></button>
    `;
    list.appendChild(div);
  });

  cvLanguages.innerHTML = "";
  const ul = document.createElement("ul");
  ul.className = "languages-list";
  cvData.languages.forEach(l => {
    const li = document.createElement("li");
    li.innerHTML = `<span>${l.name}</span> <span class="stars">${l.level}</span>`;
    ul.appendChild(li);
  });
  cvLanguages.appendChild(ul);
  
  toggleSectionVisibility('languagesSection', cvData.languages.length > 0);
}

function updateLang(id, field, value) {
  const l = cvData.languages.find(item => item.id === id);
  if (l) l[field] = value;
  renderLanguages();
  save();
}

// Hobbies Functions
function addHobby() {
  const id = Date.now();
  cvData.hobbies.push({ id, name: "" });
  renderHobbies();
  save();
}

function removeHobby(id) {
  cvData.hobbies = cvData.hobbies.filter(h => h.id !== id);
  renderHobbies();
  save();
}

function renderHobbies() {
  const list = document.getElementById("hobbiesList");
  list.innerHTML = "";
  cvData.hobbies.forEach(h => {
    const div = document.createElement("div");
    div.className = "form-item-inline";
    div.innerHTML = `
      <input type="text" placeholder="Hobby" value="${h.name}" oninput="updateHobby(${h.id}, this.value)">
      <button class="btn-remove-small" onclick="removeHobby(${h.id})"><i class="fas fa-times"></i></button>
    `;
    list.appendChild(div);
  });

  cvHobbies.innerHTML = "";
  const ul = document.createElement("ul");
  ul.className = "hobbies-list";
  cvData.hobbies.forEach(h => {
    const li = document.createElement("li");
    li.innerText = h.name;
    ul.appendChild(li);
  });
  cvHobbies.appendChild(ul);
  
  toggleSectionVisibility('hobbiesSection', cvData.hobbies.length > 0);
}

function updateHobby(id, value) {
  const h = cvData.hobbies.find(item => item.id === id);
  if (h) h.name = value;
  renderHobbies();
  save();
}

// Projects Functions
function addProject() {
  const id = Date.now();
  cvData.projects.push({ id, name: "", description: "", link: "" });
  renderProjects();
  save();
}

function removeProject(id) {
  cvData.projects = cvData.projects.filter(p => p.id !== id);
  renderProjects();
  save();
}

function renderProjects() {
  const list = document.getElementById("projectsList");
  const lang = localStorage.getItem('cv_fiko_lang') || 'en';
  list.innerHTML = "";
  cvData.projects.forEach(p => {
    const div = document.createElement("div");
    div.className = "form-item";
    div.innerHTML = `
      <input type="text" placeholder="Project Name" value="${p.name}" oninput="updateProject(${p.id}, 'name', this.value)">
      <input type="text" placeholder="Link" value="${p.link}" oninput="updateProject(${p.id}, 'link', this.value)">
      <textarea placeholder="Description" oninput="updateProject(${p.id}, 'description', this.value)">${p.description}</textarea>
      <button class="btn-remove" onclick="removeProject(${p.id})"><i class="fas fa-trash"></i> ${uiTranslations[lang].delete}</button>
    `;
    list.appendChild(div);
  });

  cvProjects.innerHTML = "";
  cvData.projects.forEach(p => {
    const div = document.createElement("div");
    div.className = "cv-item";
    div.innerHTML = `
      <div class="cv-item-header">
        <strong>${p.name}</strong>
        ${p.link ? `<a href="${p.link}" target="_blank">${p.link}</a>` : ''}
      </div>
      <p>${p.description}</p>
    `;
    cvProjects.appendChild(div);
  });
  
  toggleSectionVisibility('projectsSection', cvData.projects.length > 0);
}

function updateProject(id, field, value) {
  const p = cvData.projects.find(item => item.id === id);
  if (p) p[field] = value;
  renderProjects();
  save();
}

// Volunteer Functions
function addVolunteer() {
  const id = Date.now();
  cvData.volunteer.push({ id, role: "", organization: "", year: "" });
  renderVolunteer();
  save();
}

function removeVolunteer(id) {
  cvData.volunteer = cvData.volunteer.filter(v => v.id !== id);
  renderVolunteer();
  save();
}

function renderVolunteer() {
  const list = document.getElementById("volunteerList");
  const lang = localStorage.getItem('cv_fiko_lang') || 'en';
  list.innerHTML = "";
  cvData.volunteer.forEach(v => {
    const div = document.createElement("div");
    div.className = "form-item";
    div.innerHTML = `
      <input type="text" placeholder="Role" value="${v.role}" oninput="updateVolunteer(${v.id}, 'role', this.value)">
      <input type="text" placeholder="Organization" value="${v.organization}" oninput="updateVolunteer(${v.id}, 'organization', this.value)">
      <input type="text" placeholder="Year" value="${v.year}" oninput="updateVolunteer(${v.id}, 'year', this.value)">
      <button class="btn-remove" onclick="removeVolunteer(${v.id})"><i class="fas fa-trash"></i> ${uiTranslations[lang].delete}</button>
    `;
    list.appendChild(div);
  });

  cvVolunteer.innerHTML = "";
  cvData.volunteer.forEach(v => {
    const div = document.createElement("div");
    div.className = "cv-item";
    div.innerHTML = `
      <div class="cv-item-header">
        <strong>${v.role}</strong>
        <span>${v.year}</span>
      </div>
      <div class="cv-item-sub">${v.organization}</div>
    `;
    cvVolunteer.appendChild(div);
  });
  
  toggleSectionVisibility('volunteerSection', cvData.volunteer.length > 0);
}

function updateVolunteer(id, field, value) {
  const v = cvData.volunteer.find(item => item.id === id);
  if (v) v[field] = value;
  renderVolunteer();
  save();
}

// References Functions
function addReference() {
  const id = Date.now();
  cvData.references.push({ id, name: "", contact: "" });
  renderReferences();
  save();
}

function removeReference(id) {
  cvData.references = cvData.references.filter(r => r.id !== id);
  renderReferences();
  save();
}

function renderReferences() {
  const list = document.getElementById("referencesList");
  const lang = localStorage.getItem('cv_fiko_lang') || 'en';
  list.innerHTML = "";
  cvData.references.forEach(r => {
    const div = document.createElement("div");
    div.className = "form-item";
    div.innerHTML = `
      <input type="text" placeholder="Name" value="${r.name}" oninput="updateReference(${r.id}, 'name', this.value)">
      <input type="text" placeholder="Contact" value="${r.contact}" oninput="updateReference(${r.id}, 'contact', this.value)">
      <button class="btn-remove" onclick="removeReference(${r.id})"><i class="fas fa-trash"></i> ${uiTranslations[lang].delete}</button>
    `;
    list.appendChild(div);
  });

  cvReferences.innerHTML = "";
  cvData.references.forEach(r => {
    const div = document.createElement("div");
    div.className = "cv-item";
    div.innerHTML = `
      <div class="cv-item-header">
        <strong>${r.name}</strong>
      </div>
      <p>${r.contact}</p>
    `;
    cvReferences.appendChild(div);
  });
  
  toggleSectionVisibility('referencesSection', cvData.references.length > 0);
}

function updateReference(id, field, value) {
  const r = cvData.references.find(item => item.id === id);
  if (r) r[field] = value;
  renderReferences();
  save();
}

// Helper to hide empty sections
function toggleSectionVisibility(sectionId, isVisible) {
  const section = document.getElementById(sectionId);
  if (section) {
    section.style.display = isVisible ? "block" : "none";
  }
}

// Image Handling
function handleImageUpload(e) {
  const file = e.target.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = function(event) {
      cvData.avatar = event.target.result;
      avatar.src = cvData.avatar;
      save();
    };
    reader.readAsDataURL(file);
  }
}

// Template Handling
function setTemplate(num) {
  const cv = document.getElementById("cvSections");
  cv.className = `cv template-${num}`;
  cvData.template = `template-${num}`;
  
  document.querySelectorAll(".template-btn").forEach((btn, idx) => {
    btn.classList.toggle("active", idx + 1 === num);
  });
  save();
}

// Storage Functions
function save() {
  localStorage.setItem("cv_fiko_data", JSON.stringify(cvData));
}

function load() {
  const saved = localStorage.getItem("cv_fiko_data");
  const savedLang = localStorage.getItem('cv_fiko_lang') || 'en';
  
  if (saved) {
    try {
      const parsed = JSON.parse(saved);
      // Deep merge or ensure all fields exist to prevent undefined
      cvData = { ...cvData, ...parsed };
      
      // Explicitly clean summary and other critical fields
      if (cvData.summary === undefined || cvData.summary === null || cvData.summary === "undefined") {
        cvData.summary = "";
      }
      cvData.firstName = cvData.firstName || "";
      cvData.lastName = cvData.lastName || "";
      cvData.title = cvData.title || "";
    } catch (e) {
      console.error("Error parsing saved data", e);
    }
    
    // Update form inputs with safety checks
    if (firstNameInput) firstNameInput.value = cvData.firstName || "";
    if (lastNameInput) lastNameInput.value = cvData.lastName || "";
    if (titleInput) titleInput.value = cvData.title || "";
    if (summaryInput) summaryInput.value = cvData.summary || "";
    if (emailInput) emailInput.value = cvData.email || "";
    if (phoneInput) phoneInput.value = cvData.phone || "";
    if (addressInput) addressInput.value = cvData.address || "";
    if (birthPlaceInput) birthPlaceInput.value = cvData.birthPlace || "";
    if (nationalityInput) nationalityInput.value = cvData.nationality || "";
    if (birthDayInput) birthDayInput.value = cvData.birthDay || "";
    if (birthMonthInput) birthMonthInput.value = cvData.birthMonth || "";
    if (birthYearInput) birthYearInput.value = cvData.birthYear || "";
    if (genderInput) genderInput.value = cvData.gender || "";
    
    if (cvData.avatar && avatar) avatar.src = cvData.avatar;
    if (cvData.template) {
      const parts = cvData.template.split("-");
      if (parts.length > 1) setTemplate(parseInt(parts[1]));
    }
  } else {
    // Load default data based on language
    const defaults = defaultData[savedLang] || defaultData.en;
    cvData.firstName = defaults.firstName || "";
    cvData.lastName = defaults.lastName || "";
    cvData.title = defaults.title || "";
    cvData.summary = defaults.summary || "";
    cvData.nationality = defaults.nationality || "";
    cvData.address = defaults.address || "";
    cvData.experience = JSON.parse(JSON.stringify(defaults.experience || []));
    cvData.education = JSON.parse(JSON.stringify(defaults.education || []));
    cvData.skills = JSON.parse(JSON.stringify(defaults.skills || []));
    cvData.languages = JSON.parse(JSON.stringify(defaults.languages || []));
    cvData.hobbies = JSON.parse(JSON.stringify(defaults.hobbies || []));
    
    // Update form inputs with defaults
    if (firstNameInput) firstNameInput.value = cvData.firstName;
    if (lastNameInput) lastNameInput.value = cvData.lastName;
    if (titleInput) titleInput.value = cvData.title;
    if (summaryInput) summaryInput.value = cvData.summary;
    if (nationalityInput) nationalityInput.value = cvData.nationality;
    if (addressInput) addressInput.value = cvData.address;
  }

  // Final safety check for summary before rendering
  if (cvData.summary === undefined || cvData.summary === null || cvData.summary === "undefined") {
    cvData.summary = "";
  }

  renderExperience();
  renderEducation();
  renderCourses();
  renderSkills();
  renderLanguages();
  renderHobbies();
  renderProjects();
  renderVolunteer();
  renderReferences();
  renderSocialLinks();
  
  // Force update of preview elements
  updateName();
  updateTitle();
  updateSummary();
  renderContactPreview();
}

// PDF Download
function downloadPDF() {
  const element = document.getElementById("cvSections");
  const pdfBtn = document.getElementById("pdfBtn");
  const originalText = pdfBtn.innerHTML;
  
  // Show loading state
  pdfBtn.disabled = true;
  pdfBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Generating...';

  const opt = {
    margin: 0,
    filename: `CV_${cvData.firstName || 'Fiko'}_${cvData.lastName || 'Pro'}.pdf`,
    image: { type: 'jpeg', quality: 0.98 },
    html2canvas: { 
      scale: 2, // Reduced scale slightly for better mobile performance
      useCORS: true,
      letterRendering: true,
      allowTaint: true,
      logging: false
    },
    jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
  };

  // Use Blob approach for better mobile compatibility
  html2pdf().set(opt).from(element).toPdf().output('blob').then((blob) => {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = opt.filename;
    document.body.appendChild(a);
    a.click();
    
    // Cleanup
    setTimeout(() => {
      document.body.removeChild(a);
      window.URL.revokeObjectURL(url);
      pdfBtn.disabled = false;
      pdfBtn.innerHTML = originalText;
    }, 100);
  }).catch(err => {
    console.error("PDF Generation Error:", err);
    alert("Error generating PDF. Please try again.");
    pdfBtn.disabled = false;
    pdfBtn.innerHTML = originalText;
  });
}

// Language Switcher Logic
function switchLanguage(lang) {
  console.log(`Applying language: ${lang}`);
  
  // Update HTML tag lang and dir
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';

  // Update CV Direction and Language
  const cvContainer = document.getElementById('cvSections');
  if (cvContainer) {
    if (lang === 'ar') {
      cvContainer.style.direction = 'rtl';
      cvContainer.style.textAlign = 'right';
    } else {
      cvContainer.style.direction = 'ltr';
      cvContainer.style.textAlign = 'left';
    }
  }

  const t = uiTranslations[lang];
  
  // Update CV Section Titles
  const titles = document.querySelectorAll('.section-title');
  if (titles.length >= 10) {
    titles[0].innerText = t.summary || (lang === 'ar' ? "الملخص المهني" : (lang === 'fr' ? "Résumé Professionnel" : "Professional Summary"));
    titles[1].innerText = t.experience;
    titles[2].innerText = t.education;
    titles[3].innerText = t.courses;
    titles[4].innerText = t.skills;
    titles[5].innerText = t.languages;
    titles[6].innerText = t.hobbies;
    titles[7].innerText = t.projects;
    titles[8].innerText = t.volunteer;
    titles[9].innerText = t.references;
  }

  // Update UI Labels in the form panel
  const sections = document.querySelectorAll('.form-section');
  sections.forEach(section => {
    const h3 = section.querySelector('h3');
    if (!h3) return;
    const text = h3.innerText.trim();
    if (text.includes("المعلومات الشخصية") || text.includes("Personal Info") || text.includes("Infos Personnelles")) h3.innerHTML = `<i class="fas fa-user"></i> ${t.personal_info}`;
    if (text.includes("الخبرات العملية") || text.includes("Work Experience") || text.includes("Expérience Professionnelle")) h3.innerHTML = `<i class="fas fa-briefcase"></i> ${t.experience}`;
    if (text.includes("المؤهلات الأكاديمية") || text.includes("Education") || text.includes("Éducation")) h3.innerHTML = `<i class="fas fa-graduation-cap"></i> ${t.education}`;
    if (text.includes("الدورات التدريبية") || text.includes("Training") || text.includes("Formations")) h3.innerHTML = `<i class="fas fa-certificate"></i> ${t.courses}`;
    if (text.includes("المهارات المهنية") || text.includes("Professional Skills") || text.includes("Compétences Professionnelles")) h3.innerHTML = `<i class="fas fa-star"></i> ${t.skills}`;
    if (text.includes("اللغات") || text.includes("Languages") || text.includes("Langues")) h3.innerHTML = `<i class="fas fa-language"></i> ${t.languages}`;
    if (text.includes("الهوايات") || text.includes("Hobbies") || text.includes("Loisirs")) h3.innerHTML = `<i class="fas fa-heart"></i> ${t.hobbies}`;
    if (text.includes("المشاريع") || text.includes("Projects") || text.includes("Projets")) h3.innerHTML = `<i class="fas fa-project-diagram"></i> ${t.projects}`;
    if (text.includes("التطوع") || text.includes("Volunteer") || text.includes("Bénévolat")) h3.innerHTML = `<i class="fas fa-hands-helping"></i> ${t.volunteer}`;
    if (text.includes("المراجع") || text.includes("References") || text.includes("Références")) h3.innerHTML = `<i class="fas fa-user-check"></i> ${t.references}`;
  });

  // Update Social Labels
  const socialLabel = document.getElementById("socialLabel");
  if (socialLabel) socialLabel.innerText = t.social_links;
  const addSocialText = document.getElementById("addSocialText");
  if (addSocialText) addSocialText.innerText = t.add_social;

  // Update Form Labels
  const labels = document.querySelectorAll('.form-group label');
  labels.forEach(label => {
    const text = label.innerText.trim();
    if (text === "الاسم الأول" || text === "First Name" || text === "Prénom") label.innerText = t.first_name;
    if (text === "الكنية / اسم العائلة" || text === "Last Name" || text === "Nom de famille") label.innerText = t.last_name;
    if (text === "المسمى الوظيفي" || text === "Job Title" || text === "Titre du poste") label.innerText = t.job_title;
    if (text === "الملخص المهني / النبذة الشخصية" || text === "Professional Summary" || text === "Résumé Professionnel") label.innerText = t.summary_label;
    if (text === "رقم الهاتف" || text === "Phone Number" || text === "Numéro de téléphone") label.innerText = t.phone;
    if (text === "البريد الإلكتروني" || text === "Email Address" || text === "Adresse e-mail") label.innerText = t.email;
    if (text === "العنوان / المقر" || text === "Address / Location" || text === "Adresse / Lieu") label.innerText = t.address;
    if (text === "تاريخ الميلاد" || text === "Birth Date" || text === "Date de naissance") label.innerText = t.birth_date;
    if (text === "الجنس" || text === "Gender" || text === "Genre") label.innerText = t.gender;
    if (text === "الجنسية" || text === "Nationality" || text === "Nationalité") label.innerText = t.nationality;
    if (text === "مكان الميلاد" || text === "Birth Place" || text === "Lieu de naissance") label.innerText = t.birth_place;
    if (text === "حساب فيسبوك" || text === "Facebook Profile" || text === "Profil Facebook") label.innerText = t.facebook;
  });

  // Load default data for the new language if no saved data exists
  const saved = localStorage.getItem("cv_fiko_data");
  if (!saved) {
    const defaults = defaultData[lang] || defaultData.en;
    cvData.firstName = defaults.firstName || "";
    cvData.lastName = defaults.lastName || "";
    cvData.title = defaults.title || "";
    cvData.summary = defaults.summary || "";
    cvData.nationality = defaults.nationality || "";
    cvData.address = defaults.address || "";
    cvData.experience = JSON.parse(JSON.stringify(defaults.experience || []));
    cvData.education = JSON.parse(JSON.stringify(defaults.education || []));
    cvData.skills = JSON.parse(JSON.stringify(defaults.skills || []));
    cvData.languages = JSON.parse(JSON.stringify(defaults.languages || []));
    cvData.hobbies = JSON.parse(JSON.stringify(defaults.hobbies || []));
    
    // Update form inputs with defaults
    if (firstNameInput) firstNameInput.value = cvData.firstName;
    if (lastNameInput) lastNameInput.value = cvData.lastName;
    if (titleInput) titleInput.value = cvData.title;
    if (summaryInput) summaryInput.value = cvData.summary;
    if (nationalityInput) nationalityInput.value = cvData.nationality;
    if (addressInput) addressInput.value = cvData.address;
  }

  // Update Buttons
  const pdfBtn = document.getElementById("pdfBtn");
  if (pdfBtn) pdfBtn.innerHTML = `<i class="fas fa-download"></i> ${t.download_pdf}`;
  
  const backBtn = document.querySelector(".back-btn");
  if (backBtn) backBtn.innerHTML = `<i class="fas fa-arrow-left"></i> ${t.back}`;

  const addBtns = document.querySelectorAll(".btn-add");
  addBtns.forEach(btn => {
    const text = btn.innerText.trim();
    if (text.includes("إضافة خبرة") || text.includes("Add Experience") || text.includes("Ajouter Expérience")) btn.innerHTML = `<i class="fas fa-plus"></i> ${t.add_experience}`;
    if (text.includes("إضافة تعليم") || text.includes("Add Education") || text.includes("Ajouter Éducation")) btn.innerHTML = `<i class="fas fa-plus"></i> ${t.add_education}`;
    if (text.includes("إضافة دورة") || text.includes("Add Course") || text.includes("Ajouter Formation")) btn.innerHTML = `<i class="fas fa-plus"></i> ${t.add_course}`;
    if (text.includes("إضافة مهارة") || text.includes("Add Skill") || text.includes("Ajouter Compétence")) btn.innerHTML = `<i class="fas fa-plus"></i> ${t.add_skill}`;
    if (text.includes("إضافة لغة") || text.includes("Add Language") || text.includes("Ajouter Langue")) btn.innerHTML = `<i class="fas fa-plus"></i> ${t.add_language}`;
    if (text.includes("إضافة هواية") || text.includes("Add Hobby") || text.includes("Ajouter Loisir")) btn.innerHTML = `<i class="fas fa-plus"></i> ${t.add_hobby}`;
    if (text.includes("إضافة مشروع") || text.includes("Add Project") || text.includes("Ajouter Projet")) btn.innerHTML = `<i class="fas fa-plus"></i> ${t.add_project}`;
    if (text.includes("إضافة عمل تطوعي") || text.includes("Add Volunteer") || text.includes("Ajouter Bénévolat")) btn.innerHTML = `<i class="fas fa-plus"></i> ${t.add_volunteer}`;
    if (text.includes("إضافة مرجع") || text.includes("Add Reference") || text.includes("Ajouter Référence")) btn.innerHTML = `<i class="fas fa-plus"></i> ${t.add_reference}`;
  });

  // Update Gender Select
  if (genderInput) {
    const currentVal = genderInput.value;
    genderInput.innerHTML = `
      <option value="">${t.select}</option>
      <option value="Male" ${currentVal === 'Male' ? 'selected' : ''}>${t.male}</option>
      <option value="Female" ${currentVal === 'Female' ? 'selected' : ''}>${t.female}</option>
    `;
  }

  // Update Date Placeholders
  if (birthDayInput) birthDayInput.placeholder = t.day;
  if (birthMonthInput) birthMonthInput.placeholder = t.month;
  if (birthYearInput) birthYearInput.placeholder = t.year;

  // Refresh Renders to update placeholders and internal texts
  renderExperience();
  renderEducation();
  renderCourses();
  renderSkills();
  renderLanguages();
  renderHobbies();
  renderProjects();
  renderVolunteer();
  renderReferences();
  renderSocialLinks();
  updateName();
  updateTitle();
  updateSummary();
  renderContactPreview();

  localStorage.setItem('cv_fiko_lang', lang);
}

// Initialize when page loads
window.addEventListener('DOMContentLoaded', function() {
  initializeElements();
  load();
  
  const savedLang = localStorage.getItem('cv_fiko_lang') || 'en';
  switchLanguage(savedLang);
});
