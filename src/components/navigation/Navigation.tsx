import { Component, createSignal } from "solid-js";
import './Navigation.scss';
import { A } from "@solidjs/router";
import backgroundImage from '../../assets/header_background_image3.jpg';


const Navigation: Component = () => {

  const [isOpen, setIsOpen] = createSignal(false);


  return (
    <header>
      <section class="top-banner-wrapper py-2" style={{ "background-image": `url(${backgroundImage})` }}>
        <div class="container">
          <div class="d-flex flex-wrap justify-content-center justify-content-md-between align-items-center">
            <h1 class="logo mb-0">Nebo Chiropractic</h1>

            <div id="phone-location" class="d-none d-md-block text-center text-md-end">
              <div>(801) 465-8177</div>
              <div>Serving Payson & Price, Utah</div>
            </div>
          </div>
        </div>
      </section>

      <nav class="navbar navbar-expand-md navbar-light bg-light">
        <div class="container-fluid justify-content-center">
          <button class="navbar-toggler" type="button" onClick={() => setIsOpen(!isOpen())} aria-label="Toggle navigation">
            <span class="navbar-toggler-icon"></span>
          </button>

          <div class="collapse navbar-collapse justify-content-md-center" classList={{ 'show': isOpen() }} id="navbarCollapse">
            <ul
              class="navbar-nav mb-2 mb-md-0 w-50 mx-auto flex-column flex-md-row align-items-center align-items-md-baseline justify-content-center justify-content-md-between text-center text-md-start">
              <li class="nav-item">
                <A class="nav-link" href="/" onClick={() => setIsOpen(false)} end>
                  <span>Home</span>
                </A>
              </li>
              <li class="nav-item">
                <A class="nav-link" href="/about-us">
                  <span>About us</span>
                </A>
              </li>
              <li class="nav-item">
                <A class="nav-link" href="/office-hours" onClick={() => setIsOpen(false)}>
                  <span>Office hours</span>
                </A>
              </li>
            </ul>
          </div>
        </div >
      </nav >
    </header >
  );
}

export default Navigation;