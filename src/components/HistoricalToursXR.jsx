import React from "react";
import GameplayShowcase from "./GameplayShowcase.jsx";
import ProjectSectionNavigation from "./ProjectSectionNavigation.jsx";
import SiteFooter from "./SiteFooter.jsx";
import SiteHeader from "./SiteHeader.jsx";
import { historicalToursVideos } from "../data/historical-tours-xr.js";

const description = [
  "A virtual historical tourism experience developed using Unity XR for the Meta Quest VR headset. The project allows users to explore multiple historical monuments and locations in an immersive virtual environment.",
  "The experience features existing 3D monument models, including the Church of St. Peter, Pula Arena, Montonovo Castle, Heintz Hall and other historical locations. Lighting was incorporated to enhance the visual presentation of the environments.",
  "Users can freely explore the monuments in VR, physically look around and discover historical information through interactive information panels. These panels appear when users approach the respective monuments, allowing them to learn about each location while exploring.",
  "My Contribution: Worked on the XR implementation as part of a team project, helping develop the virtual reality experience using Unity XR for Meta Quest.",
];

const features = [
  "Multiple historical monuments and locations",
  "Immersive virtual tourism experience",
  "Meta Quest VR support",
  "Unity XR implementation",
  "Free exploration of historical locations",
  "VR-based viewing and movement",
  "Proximity-based historical information panels",
  "Environment lighting",
];

const projectSections = [
  { id: "overview", label: "Overview" },
  { id: "features", label: "Key Features" },
  ...historicalToursVideos.map((video) => ({
    id: video.id,
    label: video.title,
  })),
];

export default function HistoricalToursXR() {
  return (
    <>
      <SiteHeader projectPage includeHome />
      <main className="case-study historical-tours-xr-case-study">
        <section className="case-hero" aria-labelledby="historical-tours-title">
          <figure className="case-image case-hero__image">
            <img
              src="/images/unity/historical-tours/Screenshot%202026-12-05%20143128.png"
              alt=""
              loading="eager"
              onError={(event) => event.currentTarget.remove()}
            />
          </figure>
          <div className="case-hero__content container">
            <a className="case-back-link" href="/#work">
              Back to Work
            </a>
            <p className="case-hero__type">Virtual Historical Tourism</p>
            <p className="project-category project-category--detail">
              UNITY XR
            </p>
            <h1 id="historical-tours-title">
              Historical Tours and Monuments Using XR
            </h1>
            <ul className="case-hero__details" aria-label="Project information">
              <li>Engine: Unity</li>
              <li>Category: UNITY XR</li>
              <li>Technology: Unity XR</li>
              <li>Platform: Meta Quest VR</li>
              <li>Project Type: Team Project</li>
              <li>My Role: XR Implementation</li>
            </ul>
          </div>
        </section>

        <ProjectSectionNavigation sections={projectSections} />

        <section
          className="case-section case-section--text-only"
          id="overview"
          data-project-section
          data-project-nav-label="Overview"
          aria-labelledby="historical-tours-overview-title"
        >
          <div className="container">
            <div className="case-section__layout">
              <div className="case-section__copy">
                <h2 id="historical-tours-overview-title">Overview</h2>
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
          aria-labelledby="historical-tours-features-title"
        >
          <div className="container">
            <div className="case-section__layout">
              <div className="case-section__copy">
                <h2 id="historical-tours-features-title">Key Features</h2>
                <ul className="case-bullets">
                  {features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <GameplayShowcase videos={historicalToursVideos} />
      </main>
      <SiteFooter projectPage />
    </>
  );
}
