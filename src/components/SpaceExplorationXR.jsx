import React from "react";
import GameplayShowcase from "./GameplayShowcase.jsx";
import ProjectSectionNavigation from "./ProjectSectionNavigation.jsx";
import SiteFooter from "./SiteFooter.jsx";
import SiteHeader from "./SiteHeader.jsx";
import { spaceExplorationVideos } from "../data/space-exploration-xr.js";

const description = [
  "An immersive space exploration experience developed using Unity and XR, allowing users to explore Mars and the solar system through a spaceship in virtual reality.",
  "The environment was built using existing 3D assets, with Mars terrain and craters created using Unity's Terrain Tools. The scene includes a solar system, spacecraft, asteroids and a space skybox, supported by lighting effects, planet rotations and environmental animations.",
  "The experience was developed for the Meta Quest VR headset using Unity XR. Users can control the spaceship through VR controllers and freely explore the environment rather than following a predefined path. Approaching planets reveals in-world information panels, allowing users to learn about the planets while exploring.",
  "My Contribution: Worked on programming and XR implementation as part of a team project, including C# scripting for spaceship movement, planet rotation and interactions. The project was tested as a working VR experience on a Meta Quest headset.",
];

const features = [
  "Immersive solar system exploration",
  "Mars terrain and crater creation",
  "Spaceship-based free exploration",
  "Meta Quest VR support",
  "Unity XR implementation",
  "VR controller-based spaceship controls",
  "C# scripting and interactive systems",
  "Planet information displayed within the environment",
  "Planet rotation and environmental animations",
];

const projectSections = [
  { id: "overview", label: "Overview" },
  { id: "features", label: "Key Features" },
  ...spaceExplorationVideos.map((video) => ({
    id: video.id,
    label: video.title,
  })),
];

export default function SpaceExplorationXR() {
  return (
    <>
      <SiteHeader projectPage includeHome />
      <main className="case-study space-exploration-xr-case-study">
        <section className="case-hero" aria-labelledby="space-exploration-title">
          <figure className="case-image case-hero__image">
            <img
              src="/images/unity/space-exploration/Screenshot%202026-12-05%20143032.png"
              alt=""
              loading="eager"
              onError={(event) => event.currentTarget.remove()}
            />
          </figure>
          <div className="case-hero__content container">
            <a className="case-back-link" href="/#work">
              Back to Work
            </a>
            <p className="case-hero__type">Immersive VR Experience</p>
            <p className="project-category project-category--detail">
              UNITY XR
            </p>
            <h1 id="space-exploration-title">Space Exploration Using XR</h1>
            <ul className="case-hero__details" aria-label="Project information">
              <li>Engine: Unity</li>
              <li>Category: UNITY XR</li>
              <li>Technology: Unity XR</li>
              <li>Programming: C#</li>
              <li>Platform: Meta Quest VR</li>
              <li>Project Type: Team Project</li>
              <li>My Role: Programming and XR Implementation</li>
            </ul>
          </div>
        </section>

        <ProjectSectionNavigation sections={projectSections} />

        <section
          className="case-section case-section--text-only"
          id="overview"
          data-project-section
          data-project-nav-label="Overview"
          aria-labelledby="space-exploration-overview-title"
        >
          <div className="container">
            <div className="case-section__layout">
              <div className="case-section__copy">
                <h2 id="space-exploration-overview-title">Overview</h2>
                {description.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section
          className="case-section case-section--text-only"
          id="features"
          data-project-section
          data-project-nav-label="Key Features"
          aria-labelledby="space-exploration-features-title"
        >
          <div className="container">
            <div className="case-section__layout">
              <div className="case-section__copy">
                <h2 id="space-exploration-features-title">Key Features</h2>
                <ul className="case-bullets">
                  {features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <GameplayShowcase videos={spaceExplorationVideos} />
      </main>
      <SiteFooter projectPage />
    </>
  );
}
