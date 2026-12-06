import React from "react";
import CaseStudySection from "./CaseStudySection.jsx";
import ProjectImage from "./ProjectImage.jsx";
import ProjectSectionNavigation from "./ProjectSectionNavigation.jsx";
import SiteFooter from "./SiteFooter.jsx";
import SiteHeader from "./SiteHeader.jsx";

const image = (folder, filename, width, height, alt, caption) => ({
  src: `/images/Interactablegametemplate/${encodeURIComponent(folder)}/${encodeURIComponent(filename)}`,
  width,
  height,
  alt,
  caption,
  fit: "contain",
});

const coverImage = {
  src: "/images/Interactablegametemplate/coverphoto/42460898-ed37-4b6c-9d8d-d08bfb976b2a.jpg",
  width: 960,
  height: 540,
  alt: "The interaction test level with a player character, interaction objects and doors.",
};

const sections = [
  {
    id: "overview",
    title: "Overview",
    navLabel: "Overview",
    lead:
      "A modular and reusable interaction system developed in Unreal Engine 5 using Blueprints.",
    paragraphs: [
      "A common interaction framework lets different objects share the core interaction logic instead of rebuilding it for every object.",
    ],
    bullets: [
      "A Parent Interactable Blueprint for shared functionality.",
      "A Blueprint Interface that defines the interaction functions.",
      "Child Blueprints for individual interaction behaviours.",
    ],
    images: [
      image(
        "Overview",
        "Screenshot 2026-12-06 111414.png",
        1913,
        962,
        "The player character facing a door in the interaction test level.",
        "The shared interaction system in its test level.",
      ),
      image(
        "Overview",
        "Screenshot 2026-12-06 111434.png",
        1806,
        966,
        "A highlighted door with its interaction prompt visible.",
        "A focused door displays its interaction prompt and highlight.",
      ),
    ],
  },
  {
    id: "interaction-system",
    title: "Interaction Detection and Feedback",
    navLabel: "Interaction System",
    lead:
      "The player can interact when a camera trace is focused on an object that is within that object's configured range.",
    steps: [
      "A camera-based Line Trace checks which object the player is looking at.",
      "The system checks whether the player is within the object's configured interaction distance.",
      "The interaction prompt appears only when both conditions are satisfied.",
      "The focused object is highlighted.",
      "Looking away removes the highlight and prompt.",
      "The player presses F to interact.",
    ],
    bullets: [
      "The interaction distance variable is defined in the parent Blueprint.",
      "Child Blueprints can configure their own interaction distance and prompt text.",
    ],
    images: [
      image(
        "Interactiondetection",
        "Screenshot 2026-12-06 111635.png",
        1823,
        973,
        "A debug view showing line trace rays aimed at the door.",
        "Debug rays show the camera-based trace testing the target.",
      ),
      image(
        "Interactiondetection",
        "Screenshot 2026-12-06 111711.png",
        987,
        588,
        "Blueprint logic that validates the focused target, updates prompt text and handles interaction input.",
        "Blueprint flow for target validation, prompt updates and interaction input.",
      ),
    ],
  },
  {
    id: "blueprint-architecture",
    title: "Blueprint Architecture",
    navLabel: "Blueprint Architecture",
    lead:
      "Shared interaction rules live in the parent and interface; child classes supply the object-specific response.",
    groups: [
      {
        title: "Parent Interactable Blueprint",
        paragraphs: [
          "Handles the shared interaction functionality, including detection, distance checking, highlighting and prompt display.",
        ],
      },
      {
        title: "Blueprint Interface",
        paragraphs: [
          "Interaction functions are defined through a Blueprint Interface. Additional interface functions can be added as new interaction requirements arise.",
        ],
      },
      {
        title: "Child Blueprints",
        paragraphs: [
          "Each child class implements its own interaction behaviour while using the shared functionality from the parent.",
          "Create a new interactable type as a child class and implement the required interface functions; the parent does not need to be modified for each new type.",
        ],
      },
    ],
    images: [
      image(
        "Blueprintarchitecture",
        "Screenshot 2026-12-06 111734.png",
        1691,
        910,
        "The Blueprint Interface listing interaction functions, prompt text, interaction distance and highlight control.",
        "The Blueprint Interface defines the shared interaction function set.",
      ),
      image(
        "Blueprintarchitecture",
        "Screenshot 2026-12-06 111755.png",
        1021,
        587,
        "The pickup child Blueprint playing sound feedback and destroying its actor after interaction.",
        "A pickup child Blueprint supplies its own interaction response.",
      ),
    ],
  },
  {
    id: "interactions",
    title: "Implemented Interactions",
    navLabel: "Implemented Interactions",
    groups: [
      {
        title: "Object Pickup",
        bullets: [
          "The player presses F to interact.",
          "The pickup plays sound feedback.",
          "The picked-up object disappears because its Actor is destroyed.",
          "No pickup animation is implemented.",
        ],
      },
      {
        title: "Door Interaction",
        bullets: [
          "An Unreal Engine Timeline controls opening and closing by rotating the door; closing reverses the rotation.",
          "The prompt reads Open while the door is closed and Close while it is open.",
          "The next interaction becomes available after the current door animation finishes.",
          "No door sound effects are implemented.",
        ],
      },
    ],
    images: [
      image(
        "Implemented interaction",
        "Screenshot 2026-12-06 111829.png",
        1007,
        592,
        "The door Blueprint switches interaction state and uses a Timeline to rotate the door.",
        "Door Blueprint logic uses a Timeline for rotation and state changes.",
      ),
      image(
        "Implemented interaction",
        "Screenshot 2026-12-06 111854.png",
        1007,
        585,
        "The door interaction setup shown in the Unreal Engine test level.",
        "The door interactable in the gameplay test level.",
      ),
    ],
  },
  {
    id: "reusability-demo",
    title: "Reusability and Gameplay Demo",
    navLabel: "Reusability & Demo",
    lead:
      "New interactables reuse the parent functionality while keeping their own interaction response and prompt.",
    steps: [
      "Create a new Child Blueprint from the Parent Interactable Blueprint.",
      "Implement the required Blueprint Interface functions.",
      "Configure the interaction properties and prompt text.",
      "Add the new interactable object to the level.",
    ],
    paragraphs: [
      "The new interaction uses the shared parent functionality without changing the parent Blueprint. Multiple doors and pickup objects were placed in the same level and tested successfully together.",
    ],
    images: [
      image(
        "Reuasbility",
        "Screenshot 2026-12-06 112025.png",
        1802,
        955,
        "A door interactable placed in the shared test level.",
        "An interactable door in the level used to test reuse.",
      ),
      image(
        "Reuasbility",
        "Screenshot 2026-12-06 112047.png",
        1812,
        951,
        "The player looking at a pickup object with its Pickup prompt visible.",
        "A pickup object uses its own prompt while sharing the common interaction flow.",
      ),
    ],
  },
];

const projectSections = sections.map((section) => ({
  id: section.id,
  label: section.navLabel || section.title,
}));

export default function InteractableGameTemplate() {
  return (
    <>
      <SiteHeader projectPage />
      <main className="case-study interactable-case-study">
        <section className="case-hero" aria-labelledby="interactable-case-title">
          <ProjectImage
            image={coverImage}
            className="case-hero__image"
            loading="eager"
            zoomable={false}
            caption={null}
          />
          <div className="case-hero__content container">
            <a className="case-back-link" href="/#work">
              Back to Work
            </a>
            <h1 id="interactable-case-title">
              Reusable Interactable Game Template
            </h1>
            <p className="project-category project-category--detail">
              UNREAL ENGINE 5
            </p>
            <p className="case-hero__summary">
              A shared Blueprint interaction framework for configurable doors,
              pickups and other interactable objects.
            </p>
            <ul className="case-hero__details" aria-label="Project details">
              <li>Unreal Engine 5</li>
              <li>Blueprints</li>
              <li>Reusable gameplay template</li>
              <li>Completed project</li>
            </ul>
          </div>
        </section>

        <ProjectSectionNavigation sections={projectSections} />

        {sections.map((section, index) => (
          <CaseStudySection
            key={section.id}
            section={section}
            layout={index % 2 === 0 ? "right" : "left"}
          />
        ))}
      </main>
      <SiteFooter projectPage />
    </>
  );
}
