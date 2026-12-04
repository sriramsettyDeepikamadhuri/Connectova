import { useEffect } from "react";
import logo from "../assets/connectova-logo.webp";

export default function WelcomeIntro({ onFinish }) {
  useEffect(() => {
    const timer = window.setTimeout(onFinish, 3000);
    return () => window.clearTimeout(timer);
  }, [onFinish]);

  return (
    <section className="welcome-intro" aria-label="Welcome to Connectova">
      <div className="intro-orbit orbit-one" />
      <div className="intro-orbit orbit-two" />
      <div className="intro-content">
        <img className="intro-logo" src={logo} alt="Connectova logo" />
        <p className="intro-tagline">Turn Unused Data Into <span>Local Access.</span></p>
        <div className="intro-loader"><i /></div>
        <button className="intro-skip" onClick={onFinish}>Skip intro</button>
      </div>
    </section>
  );
}
