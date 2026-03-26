import type { Component } from 'solid-js';
import './footer.scss';
import { A } from '@solidjs/router';
import FontAwesomeIcon from 'solid-fa';
import { faLocationDot } from '@fortawesome/free-solid-svg-icons/faLocationDot';
import { faEnvelope } from '@fortawesome/free-solid-svg-icons/faEnvelope';
import { faPhone } from '@fortawesome/free-solid-svg-icons/faPhone';
import { faFax } from '@fortawesome/free-solid-svg-icons/faFax';

const Footer: Component = () => {

  return (
    <>
      <footer class="pt-3 pb-2">
        <div class="container text-center text-md-left">
          <div class="row text-center text-md-left text-lg-start">

            <div class="col-12 col-md-4 col-lg-3 mx-auto mt-3">
              <h5 class="logo mb-0 mx-auto mx-md-0">Nebo Chiropractic</h5>
              <div class="animated-link-container ms-4">
                <ul class="navbar-nav">
                  <li class="nav-item">
                    <A class="nav-link animated-link" href="/privacy-policy">Privacy Policy</A>
                  </li>
                </ul>
              </div>
            </div>

            <div class="col-md-4 col-lg-3 mx-auto mt-3">
              <h6 class="text-uppercase mb-4 fw-bold text-primary">Locations</h6>
              <div class="mb-3">
                <p class="mb-1 fw-bold">Payson Office</p>
                <p class="small text-muted mb-0">675 S 100 W #4, Payson, UT 84651</p>
              </div>
              <div>
                <p class="mb-1 fw-bold">Price Office</p>
                <p class="small text-muted mb-0">Address for Price, UT 84501</p>
              </div>
            </div>

            <div class="col-12 col-md-4 col-lg-3 mx-auto mt-3">
              <h6 class="text-uppercase mb-4 fw-bold text-primary">Contact</h6>
              <a href="mailto:mtnebochiro@gmail.com"
                class="d-flex align-items-center justify-content-center justify-content-md-start text-decoration-none text-reset mb-3 animated-link-container">
                <FontAwesomeIcon scale={0.8} icon={faEnvelope} class="me-3 fs-4 align-middle" />
                <span class="animated-link">mtnebochiro@gmail.com</span>
              </a>

              <a href="tel:+18014658177"
                class="d-flex align-items-center justify-content-center justify-content-md-start text-decoration-none text-reset mb-3 animated-link-container">
                <FontAwesomeIcon scale={0.8} icon={faPhone} class="me-3 fs-4 align-middle" />
                <span class="animated-link">+1 801-465-8177</span>
              </a>

              <a href="tel:+18014658266"
                class="d-flex align-items-center justify-content-center justify-content-md-start text-decoration-none text-reset mb-3 animated-link-container">
                <FontAwesomeIcon scale={0.8} icon={faFax} class="me-3 fs-4 align-middle" />
                <span class="animated-link">+1 801-465-8266</span>
              </a >
            </div >
          </div >

          <hr class="mb-4"></hr>

          <div class="row align-items-center">
            <div class="col-md-5 col-lg-4">
              <div class="text-center text-md-right">
                <ul class="list-unstyled list-inline">
                  <li class="list-inline-item">
                    <a href="#" class="btn-floating btn-sm social-icon"><i class="fab fa-facebook"></i></a>
                  </li>
                  <li class="list-inline-item">
                    <a href="#" class="btn-floating btn-sm social-icon"><i class="fab fa-twitter"></i></a>
                  </li>
                  <li class="list-inline-item">
                    <a href="#" class="btn-floating btn-sm social-icon"><i class="fab fa-google-plus"></i></a>
                  </li>
                  <li class="list-inline-item">
                    <a href="#" class="btn-floating btn-sm social-icon"><i class="fab fa-linkedin-in"></i></a>
                  </li>
                </ul>
              </div>
            </div>
            <div class="col-md-7 col-lg-8">
              <p class="text-center text-md-end">© 2026 Copyright:
                <strong>Nebo Chiropractic</strong>
              </p>
            </div>
          </div>
        </div >
      </footer >
    </>
  );
};

export default Footer;