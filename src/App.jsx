import React, { useEffect } from "react";
import About from "./components/About.jsx";
import CarCinematicsCaseStudy from "./components/CarCinematicsCaseStudy.jsx";
import EchoesCaseStudy from "./components/EchoesCaseStudy.jsx";
import FeaturedProject from "./components/FeaturedProject.jsx";
import Hero from "./components/Hero.jsx";
import HistoricalToursXR from "./components/HistoricalToursXR.jsx";
import InteractableGameTemplate from "./components/InteractableGameTemplate.jsx";
import Projects from "./components/Projects.jsx";
import SiteFooter from "./components/SiteFooter.jsx";
import SiteHeader from "./components/SiteHeader.jsx";
import SpaceExplorationXR from "./components/SpaceExplorationXR.jsx";
import ThreeLevelCarGame from "./components/ThreeLevelCarGame.jsx";
import { portfolioImages } from "./data/portfolio.js";

const ECHOES_PATH = "/projects/echoes-of-tomorrow";
const CAR_CINEMATICS_PATH = "/projects/car-cinematics";
const INTERACTABLE_TEMPLATE_PATH = "/projects/interactable-game-template";
const THREE_LEVEL_CAR_GAME_PATH = "/projects/three-level-car-game";
const SPACE_EXPLORATION_XR_PATH = "/projects/space-exploration-xr";
const HISTORICAL_TOURS_XR_PATH = "/projects/historical-tours-xr";

export default function App() {
  const currentPath = window.location.pathname.replace(/\/+$/, "") || "/";
  const isEchoesCaseStudy = currentPath === ECHOES_PATH;
  const isCarCinematics = currentPath === CAR_CINEMATICS_PATH;
  const isInteractableTemplate = currentPath === INTERACTABLE_TEMPLATE_PATH;
  const isThreeLevelCarGame = currentPath === THREE_LEVEL_CAR_GAME_PATH;
  const isSpaceExplorationXR = currentPath === SPACE_EXPLORATION_XR_PATH;
  const isHistoricalToursXR = currentPath === HISTORICAL_TOURS_XR_PATH;
  const isProjectPage =
    isCarCinematics ||
    isInteractableTemplate ||
    isThreeLevelCarGame ||
    isSpaceExplorationXR ||
    isHistoricalToursXR;
  const isHomepage = !isEchoesCaseStudy && !isProjectPage;

  useEffect(() => {
    document.title = isEchoesCaseStudy
      ? "Echoes of Tomorrow | Project Case Study"
      : isCarCinematics
        ? "Premium Garage — Automotive Cinematics | Project"
        : isInteractableTemplate
          ? "Reusable Interactable Game Template | Project"
          : isThreeLevelCarGame
            ? "Three-Level Car Game | Project"
            : isSpaceExplorationXR
              ? "Space Exploration Using XR | Project"
              : isHistoricalToursXR
                ? "Historical Tours and Monuments Using XR | Project"
                : "Gameplay Systems Programmer | Portfolio";

    if (isHomepage) {
      const availableImages = Object.fromEntries(
        Object.entries(portfolioImages).filter(([, image]) => image !== null),
      );
      window.hallmarkSlots(availableImages);
    }
  }, [
    isEchoesCaseStudy,
    isCarCinematics,
    isInteractableTemplate,
    isThreeLevelCarGame,
    isSpaceExplorationXR,
    isHistoricalToursXR,
    isHomepage,
  ]);

  if (isEchoesCaseStudy) {
    return <EchoesCaseStudy />;
  }

  if (isCarCinematics) {
    return <CarCinematicsCaseStudy />;
  }

  if (isInteractableTemplate) {
    return <InteractableGameTemplate />;
  }

  if (isThreeLevelCarGame) {
    return <ThreeLevelCarGame />;
  }

  if (isSpaceExplorationXR) {
    return <SpaceExplorationXR />;
  }

  if (isHistoricalToursXR) {
    return <HistoricalToursXR />;
  }

  return (
    <div className="home-page">
      <SiteHeader includeHome brandLabel="Gameplay Systems Programmer" />
      <main>
        <Hero />
        <Projects />
        <FeaturedProject />
        <About />
      </main>
      <SiteFooter label="Gameplay Systems Programmer" />
    </div>
  );
}
