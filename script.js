"use strict";

// 6G: Project data stored as an array of objects
const projects = [
  {
    title: "My First Car Website",
    description: "My first page about how my love of cars started. It uses a background image, a Flexbox car list, and styled buttons. I made small readability and mobile fixes for this demo.",
    tags: ["HTML", "CSS"],
    image: "images/project1.jpg",
    alt: "First car website showing a navigation row, blue welcome banner, and text over a darkened car showroom",
    link: "projects/first-car-site/index.html"
  },
  {
    title: "Jorge's Car Garage",
    description: "A car site with a captioned video, a car table, a validated club sign-up form, car facts, and automatic dark mode.",
    tags: ["HTML", "CSS", "JavaScript"],
    image: "images/project2.jpg",
    alt: "Jorge's Car Garage page with a blue header, navigation links, and text about favorite cars",
    link: "projects/car-garage/index.html"
  },
  {
    title: "Personal Portfolio",
    description: "This mobile-first website, with a dropdown menu, light and dark themes, a filterable gallery, and an accessible contact form.",
    tags: ["HTML", "CSS", "JavaScript"],
    image: "images/project3.jpg",
    alt: "Portfolio homepage with a large introduction beside a photo of classic cars",
    link: "#home"
  }
];

// 6H: Turn the data into a JSON string, then back into a new array
const projectJson = JSON.stringify(projects, null, 2);
const savedProjects = JSON.parse(projectJson);

const root = document.documentElement;
const menuButton = document.getElementById("menu-button");
const nav = document.getElementById("primary-nav");
const themeButton = document.getElementById("theme-toggle");
const gallery = document.getElementById("project-gallery");
const projectStatus = document.getElementById("project-status");
const dataButton = document.getElementById("data-button");
const dataPanel = document.getElementById("data-panel");
const form = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");
const messageBox = document.getElementById("message");
const messageCount = document.getElementById("message-count");

/* Mobile dropdown menu */
function setMenu(isOpen) {
  nav.classList.toggle("open", isOpen);
  menuButton.setAttribute("aria-expanded", String(isOpen));
}

root.classList.add("js");
menuButton.addEventListener("click", () => {
  setMenu(menuButton.getAttribute("aria-expanded") !== "true");
});
nav.addEventListener("click", (event) => {
  if (event.target.closest("a")) setMenu(false);
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
    setMenu(false);
    menuButton.focus();
  }
});
document.addEventListener("click", (event) => {
  if (!event.target.closest(".site-header")) setMenu(false);
});
window.matchMedia("(min-width: 768px)").addEventListener("change", () => setMenu(false));

/* 6E: Dark and light theme */
function applyTheme(theme) {
  const isDark = theme === "dark";
  root.dataset.theme = theme;
  // The visible text states the current setting, so it does not rely on color.
  themeButton.textContent = isDark ? "Dark theme: On" : "Dark theme: Off";
}

function getStartingTheme() {
  let saved = null;
  try {
    saved = localStorage.getItem("theme");
  } catch (error) {
    // Storage can be blocked. The site still works without it.
  }
  if (saved === "dark" || saved === "light") return saved;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

applyTheme(getStartingTheme());
themeButton.addEventListener("click", () => {
  const nextTheme = root.dataset.theme === "dark" ? "light" : "dark";
  applyTheme(nextTheme);
  try {
    localStorage.setItem("theme", nextTheme);
  } catch (error) {
    // The theme still changes for this visit.
  }
});

/* 6D and 6G: Build the project gallery */
function createElement(tag, text, className) {
  const element = document.createElement(tag);
  if (text) element.textContent = text;
  if (className) element.className = className;
  return element;
}

function createProjectCard(project) {
  const card = createElement("article", "", "card project-card");
  const image = createElement("img");
  image.width = 800;
  image.height = 500;
  image.loading = "lazy";
  image.alt = project.alt;
  image.src = project.image;

  const tagList = createElement("ul", "", "tags");
  tagList.setAttribute("aria-label", "Technologies");
  for (const tag of project.tags) {
    tagList.append(createElement("li", tag));
  }

  const linkText = project.link === "#home" ? "Go to the portfolio homepage" : `Open ${project.title}`;
  const link = createElement("a", linkText, "button");
  link.href = project.link;

  card.append(image, createElement("h3", project.title), createElement("p", project.description), tagList, link);
  return card;
}

function renderProjects(filter) {
  const matches = savedProjects.filter((project) => filter === "All" || project.tags.includes(filter));
  gallery.replaceChildren();
  for (const project of matches) {
    gallery.append(createProjectCard(project));
  }
  projectStatus.textContent = `Showing ${matches.length} of ${savedProjects.length} projects.`;
}

const filterButtons = document.querySelectorAll(".filter");
for (const button of filterButtons) {
  button.addEventListener("click", () => {
    for (const other of filterButtons) {
      other.setAttribute("aria-pressed", String(other === button));
    }
    renderProjects(button.dataset.filter);
  });
}
renderProjects("All");

dataButton.addEventListener("click", () => {
  const willShow = dataPanel.hidden;
  dataPanel.hidden = !willShow;
  dataButton.setAttribute("aria-expanded", String(willShow));
  dataButton.textContent = willShow ? "Hide project data (JSON)" : "Show project data (JSON)";
  document.getElementById("data-output").textContent = projectJson;
  document.getElementById("data-summary").textContent =
    `JSON.stringify() made a ${projectJson.length}-character string. JSON.parse() turned it back into ${savedProjects.length} project objects, which build the gallery above.`;
});

/* 6F: Contact form validation (nothing is sent) */
const fields = ["name", "email", "topic", "reply", "date", "message", "consent"].map((id) => document.getElementById(id));

function getErrorMessage(field) {
  const value = field.value.trim();
  switch (field.id) {
    case "name":
      if (value.length < 2) return "Error: Enter your name using at least 2 characters.";
      if (!field.validity.valid) return "Error: Use only letters, spaces, apostrophes, periods, or hyphens.";
      break;
    case "email":
      if (!value || !field.validity.valid || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
        return "Error: Enter an email address like name@example.com.";
      }
      break;
    case "topic":
      if (!value) return "Error: Choose a topic.";
      break;
    case "reply":
      if (field.validity.valueMissing) return "Error: Choose when I should reply.";
      break;
    case "date":
      if (field.validity.badInput) return "Error: Enter a complete date or leave it blank.";
      if (field.validity.rangeUnderflow) return "Error: Choose today or a later date.";
      break;
    case "message":
      if (value.length < 10) return "Error: Write a message of at least 10 characters.";
      break;
    case "consent":
      if (!field.checked) return "Error: Check this box to continue.";
      break;
  }
  return "";
}

function validateField(field) {
  const message = getErrorMessage(field);
  document.getElementById(`${field.id}-error`).textContent = message;
  field.setAttribute("aria-invalid", String(message !== ""));
  return message === "";
}

function setStatus(text, type) {
  formStatus.textContent = text;
  formStatus.className = type;
}

function clearFeedback() {
  for (const field of fields) {
    field.removeAttribute("aria-invalid");
    document.getElementById(`${field.id}-error`).textContent = "";
  }
  setStatus("", "");
  messageCount.textContent = "0 of 500 characters";
}

const today = new Date();
today.setMinutes(today.getMinutes() - today.getTimezoneOffset());
document.getElementById("date").min = today.toISOString().slice(0, 10);

form.noValidate = true; // Show our own text errors; the HTML5 rules are still checked.

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const invalid = fields.filter((field) => !validateField(field));
  if (invalid.length > 0) {
    setStatus(`Please fix ${invalid.length} ${invalid.length === 1 ? "field" : "fields"} marked with an error.`, "error");
    invalid[0].focus();
    return;
  }
  const name = document.getElementById("name").value.trim();
  form.reset();
  setStatus(`Success: Thanks, ${name}! Your message passed all checks. This demo did not send or save it.`, "success");
});

// reset fires before the fields clear; this also runs after a successful submit.
form.addEventListener("reset", clearFeedback);

form.addEventListener("input", (event) => {
  if (formStatus.textContent) setStatus("", "");
  const target = event.target.name === "reply" ? document.getElementById("reply") : event.target;
  if (target.getAttribute("aria-invalid") === "true") validateField(target);
});

messageBox.addEventListener("input", () => {
  messageCount.textContent = `${messageBox.value.length} of 500 characters`;
});
