import React from "react";
import GameplayShowcase from "./GameplayShowcase.jsx";
import ProjectSectionNavigation from "./ProjectSectionNavigation.jsx";
import SiteFooter from "./SiteFooter.jsx";
import SiteHeader from "./SiteHeader.jsx";
import { threeLevelCarGameVideos } from "../data/three-level-car-game.js";

const description = [
  "A 3D driving game developed entirely by me in Unity, featuring three progressively challenging levels built around vehicle control, obstacle avoidance and time-based objectives.",
  "I created the environment from scratch using Unity's Terrain Tools, shaping the landscape with hills, slopes and mountains, and adding environmental assets such as trees, rocks, roads and buildings. All three levels share the same environment, while the gameplay difficulty increases through different obstacle arrangements and tighter time limits.",
  "The vehicle supports both PC keyboard controls and mobile touch input. I implemented the driving mechanics using C# scripts and Unity Wheel Colliders, including acceleration, steering, braking and reverse. The game also features engine sounds, sound effects and a camera-follow system.",
  "Players must navigate obstacles such as moving platforms, rotating fans and moving balls to reach the finish line before time runs out. Colliding with an obstacle restarts the current level, while successfully completing a level automatically loads the next one.",
];

const features = [
  "Three progressively challenging levels",
  "Custom terrain and environment creation",
  "PC keyboard and mobile touch controls",
  "Wheel Collider-based vehicle physics",
  "C# vehicle movement and control systems",
  "Dynamic obstacles and time-based challenges",
  "Engine audio and camera-follow system",
  "Main menu, pause and restart functionality",
  "Automatic level progression",
];

const projectSections = [
  { id: "overview", label: "Overview" },
  { id: "features", label: "Key Features" },
  ...threeLevelCarGameVideos.map((video) => ({
    id: video.id,
    label: video.title,
  })),
];

export default function ThreeLevelCarGame() {
  return (
    <>
      <SiteHeader projectPage includeHome />
      <main className="case-study car-game-case-study">
        <section className="case-hero" aria-labelledby="car-game-title">
          <figure className="case-image case-hero__image">
            <img
              src="/images/unity/car-game/Screenshot%202026-12-05%20120615.png"
              alt=""
              loading="eager"
              onError={(event) => event.currentTarget.remove()}
            />
          </figure>
          <div className="case-hero__content container">
            <a className="case-back-link" href="/#work">
              Back to Work
            </a>
            <p className="case-hero__type">3D Driving Game</p>
            <p className="project-category project-category--detail">UNITY</p>
            <h1 id="car-game-title">Three-Level Car Game</h1>
            <ul className="case-hero__details" aria-label="Project information">
              <li>Engine: Unity</li>
              <li>Programming: C#</li>
              <li>Platform: PC and Mobile</li>
              <li>Role: Solo Developer</li>
            </ul>
          </div>
        </section>

        <ProjectSectionNavigation sections={projectSections} />

        <section
          className="case-section case-section--text-only"
          id="overview"
          data-project-section
          data-project-nav-label="Overview"
          aria-labelledby="car-game-overview-title"
        >
          <div className="container">
            <div className="case-section__layout">
              <div className="case-section__copy">
                <h2 id="car-game-overview-title">Overview</h2>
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
          aria-labelledby="car-game-features-title"
        >
          <div className="container">
            <div className="case-section__layout">
              <div className="case-section__copy">
                <h2 id="car-game-features-title">Key Features</h2>
                <ul className="case-bullets">
                  {features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <GameplayShowcase videos={threeLevelCarGameVideos} />
      </main>
      <SiteFooter projectPage />
    </>
  );
}
