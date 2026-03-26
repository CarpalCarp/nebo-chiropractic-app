import { Component } from "solid-js";
import GoogleMap from "../google-map/GoogleMap";
import Footer from "../footer/Footer";
import Navigation from "../navigation/Navigation";
import { addObserver, onIntersect } from "../../utils/observer";
import "./AboutUs.scss";

const AboutUs: Component = () => {
  return (
    <>
      <Navigation></Navigation>
      <div class="container-fluid bg-white py-5">
        <div class="container py-5 fade-in" use:addObserver={onIntersect}>
          <div class="about-container text-center">

            {/* Header Section */}
            <h1 class="display-4 fw-bold mb-4 intro-greeting">A Message from Dr. Carroll</h1>

            {/* Bio Body */}
            <div class="bio-text text-center fs-5">
              <p class="lead fw-medium mb-4 text-center">
                "It is our privilege to welcome you to our office, and we look forward to providing you with exceptional care."
              </p>

              <p>
                Hello, my name is <strong>Dr. Milton Carroll</strong>. Our practice is dedicated to the comprehensive treatment of a wide range of conditions, including musculoskeletal disorders, sports-related injuries, and injuries resulting from automobile accidents, among many others. To support optimal recovery, we offer advanced therapies such as homeopathic trigger point injections and ozone injections.
              </p>

              <p>
                With over 23 years of clinical experience, I am a certified sports physician committed to delivering the highest standard of care. I was raised in Blanding, Utah, where I developed a lifelong passion for sports and outdoor activities—an influence that continues to shape my approach to patient care today.
              </p>

              <p>
                I have proudly served for three years on the Executive Board of the Utah Chiropractic Physicians Association, where I contributed to advancing and preserving the role of chiropractic medicine in patient-centered healthcare.
              </p>

              <p>
                Our team is honored to work with patients of all ages, including infants. We believe strongly in the benefits of chiropractic care as a natural, effective approach to maintaining overall health, supporting immune function, and promoting recovery from chronic conditions—often without the need for surgery or medication.
              </p>

              <p>
                In addition to my clinical work, I have dedicated many years to coaching and athletics, including 10 years coaching high school swimming, 3 years coaching soccer, and 3 years as a collegiate soccer player.
              </p>

              <p class="fw-bold text-center mt-5 mb-1">Our mission is simple:</p>
              <p class="fs-3 text-primary text-center fw-light">
                To help every patient achieve a healthier, more active, and fulfilling life.
              </p>
            </div>
          </div>
        </div>
      </div>
      <GoogleMap></GoogleMap>
      <Footer></Footer>
    </>
  )
};

export default AboutUs;