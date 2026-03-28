import { createSignal, type Component, For } from 'solid-js';
import Navigation from '../navigation/Navigation';
import GoogleMap from '../google-map/GoogleMap';
import Footer from '../footer/Footer';
import { Carousel, CarouselItem } from 'solid-bootstrap';
import './Home.scss';

import placeholderImg1 from '../../assets/milton_carroll.webp';
import placeholderImg2 from '../../assets/placeholder_2.jpg';
import placeholderImg3 from '../../assets/placeholder_3.jpg';
import officeRoom1 from '../../assets/office_room_1.webp';
import officeRoom2 from '../../assets/office_room_2.webp';
import officeRoom3 from '../../assets/office_room_3.webp';
import { onIntersect, addObserver } from '../../utils/observer';

const Home: Component = () => {
  const treatments = [
    "Auto Accidents",
    "Sports Injuries",
    "Rehabilitation",
    "Headaches/Migranes",
    "Back Pain",
    "Herniated Discs",
    "Neck Pain",
    "Mid Back Pain",
    "Extremities",
    "General Health and Wellness",
    "Ozone Injections",
    "Trigger Point Injections",
    "Stim cell and PRP injections",
    "Message Therapy"
  ];

  const [activeIndex, setActiveIndex] = createSignal(0);  // Starts at slide 0 (first one)

  const handleSelect = (selectedIndex: number) => {
    setActiveIndex(selectedIndex);
  };

  return (
    <>
      <Navigation />
      <Carousel
        id="myCarousel"
        controls={true}          // Enables prev/next arrows
        indicators={true}        // Enables slide indicators (dots)
        interval={5000}          // Optional: time between slides in ms (default 5000)
        touch={true}             // Enables swipe on touch devices
        pause="hover"            // Optional: pauses on hover
      >
        <CarouselItem>
          <div
            id="carouselImage1"
            class="carousel-image"
            role="img"
            aria-label="Nebo Chiropractic"
          />
          <Carousel.Caption>
            <h1>Welcome to Nebo Chiropractic.</h1>
            <p>Expert care for athletes and families in Payson and Price. Let’s get you back to the life you love.</p>
          </Carousel.Caption>
        </CarouselItem>

        <Carousel.Item>
          <div
            id="carouselImage2"
            class="carousel-image"
            role="img"
            aria-label="Nebo Chiropractic"
          />
          <Carousel.Caption>
            <h1>A Professional, Healing Space.</h1>
            <p>We combine modern techniques with a welcoming atmosphere to ensure your recovery is comfortable.</p>
          </Carousel.Caption>
        </Carousel.Item>

        <Carousel.Item>
          <div
            id="carouselImage3"
            class="carousel-image"
            role="img"
            aria-label="Nebo Chiropractic"
          />
          <Carousel.Caption class="text-end">
            <h1>Family-Owned & Operated.</h1>
            <p>Proudly serving our Utah neighbors with over 23 years of clinical experience.</p>
          </Carousel.Caption>
        </Carousel.Item>
      </Carousel>

      <div class="marketing">

        <div class="container-fluid bg-white py-5">
          <div class="container">
            <div class="row justify-content-center text-center fade-in gx-3 m-0 m-lg-4" use:addObserver={onIntersect} style={{ "--order": 0 }}>
              <div class="col-11 col-lg-3 mx-auto"> <img
                src={placeholderImg1}
                class="rounded-circle"
                height="140"
                width="140"
                alt="Nebo Chiropractic Office"
              />
                <h2 class="fw-normal">Dr. Milton Carroll</h2>
                <p>Certified sports physician with over 23 years of clinical experience. He has served for three years on the Executive Board of the Utah Chiropractic Physicians Association.</p>
              </div>

              <div class="col-11 col-lg-3 mx-auto"> <img
                src={placeholderImg2}
                class="rounded-circle"
                height="140"
                width="140"
                alt="Nebo Chiropractic Office"
              />
                <h2 class="fw-normal">Sports and Family Care</h2>
                <p>From athletic performance enhancement to chronic back pain relief, we use modern adjustment techniques tailored to your specific recovery goals.
                </p>
              </div>

              <div class="col-11 col-lg-3 mx-auto"> <img
                src={placeholderImg3}
                class="rounded-circle"
                height="140"
                width="140"
                alt="Nebo Chiropractic Office"
                style={{ "object-fit": "cover" }}
              />
                <h2 class="fw-normal">Your First Visit</h2>
                <p>We’ve been proudly serving our neighbors for years, in Payson and Price, Utah, treating every patient like a member of our own family.</p>
              </div>
            </div>
          </div>
        </div>

        <div class="container-fluid py-5" style={{ "background-color": "var(--chiro-bg-light)" }}>
          <div class="container-lg px-3 px-md-0">
            <div class="row featurette fade-in mx-0 mx-lg-5" use:addObserver={onIntersect} style={{ "--order": 1 }}>
              <div class="col-md-7 order-2 order-md-1">
                <h2 class="featurette-heading fw-normal lh-1">
                  Advanced Care. <span class="text-body-secondary">From modern injections to manual adjustments.</span>
                </h2>
                <p class="lead">
                  Dr. Carroll combines 23 years of clinical expertise with advanced therapies like homeopathic trigger point and ozone injections. Whether you are recovering from an auto accident or managing chronic pain, our approach is designed to help you avoid surgery and medication.
                </p>
              </div>
              <div class="col-md-5 order-1 order-md-2 mb-4 mb-md-0"> <img
                src={officeRoom1}
                class="featurette-image img-fluid mx-auto rounded shadow"
                alt="Chiropractic adjustment session"
                width="500"
                height="500"
                style={{ "object-fit": "cover" }}
              /> </div>
            </div>
          </div>
        </div>

        <div class="container-fluid bg-white py-5">
          <div class="container-lg px-3 px-md-0">
            <div class="row featurette fade-in mx-0 mx-lg-5" use:addObserver={onIntersect} style={{ "--order": 2 }}>
              <div class="col-md-7 order-2 order-md-2">
                <h2 class="featurette-heading fw-normal lh-1">
                  Driven by a Passion for Performance. <span class="text-body-secondary">Care informed by a lifetime of athletics.</span>
                </h2>
                <p class="lead">
                  As a former collegiate soccer player and a long-time high school coach, Dr. Carroll understands the unique demands placed on the human body. As a Certified Sports Physician, he utilizes his firsthand knowledge of competitive athletics to provide specialized care that speeds up recovery and enhances performance for athletes of all levels.
                </p>
              </div>
              <div class="col-md-5 order-1 order-md-1 mb-4 mb-md-0">
                <img
                  src={officeRoom2}
                  class="featurette-image img-fluid mx-auto rounded shadow"
                  alt="Chiropractic adjustment session"
                  width="500"
                  height="500"
                  style={{ "object-fit": "cover" }}
                /> </div>
            </div>
          </div>
        </div>

        <div class="container-fluid py-5" style={{ "background-color": "var(--chiro-bg-light)" }}>
          <div class="container-lg px-3 px-md-0">
            <div class="row featurette fade-in mx-0 mx-lg-5" use:addObserver={onIntersect} style={{ "--order": 3 }}>
              <div class="col-md-7 order-2 order-md-1">
                <h2 class="featurette-heading fw-normal lh-1">
                  Wellness That Starts Day One. <span class="text-body-secondary">A family-centered, drug-free approach to health.</span>
                </h2>
                <p class="lead">We believe chiropractic care is a vital tool for maintaining overall health and supporting the immune system at any age. Our mission is to provide natural, effective recovery plans that empower our neighbors in Utah to lead healthier, more fulfilling lives.</p>
              </div>
              <div class="col-md-5 order-1 order-md-2 mb-4 mb-md-0" use:addObserver={onIntersect} style="--order: 6">
                <img
                  src={officeRoom3}
                  class="featurette-image img-fluid mx-auto rounded shadow"
                  alt="Chiropractic adjustment session"
                  width="500"
                  height="500"
                  style={{ "object-fit": "cover" }}
                />
              </div>
            </div>
          </div>
        </div>

        <div class="container-fluid bg-white py-5">
          <div
            class="container-lg px-3 px-md-0 text-center fade-in mx-0 mx-lg-5"
            use:addObserver={onIntersect}
            style={{ "--order": 0 }}
          >
            <h2 class="fw-bold mb-5" style={{ color: "var(--chiro-text-dark)" }}>
              Treatments & Specializations
            </h2>

            <div class="d-flex flex-wrap justify-content-center pill-container mb-5">
              <For each={treatments}>
                {(treatment, index) => (
                  <span
                    class="treatment-pill"
                    style={{ "--order": index() }}
                  >
                    {treatment}
                  </span>
                )}
              </For>
            </div>

            <div
              class="row justify-content-center mt-5 pt-5 border-top fade-in mx-0 mx-lg-5"
              use:addObserver={onIntersect}
              style={{ "--order": 2 }}>
              <div class="col-12 col-lg-9 text-center px-3">
                <h3 class="h3 text-uppercase fw-bold text-secondary mb-3" style={{ "letter-spacing": "2px" }}>
                  Our Mission
                </h3>
                <p class="fs-3 fw-normal mission-text">
                  "Our mission is to empower our clients to take responsibility for their own health.
                  To provide our patients with the tools and services they need to accelerate
                  healing and lead more fulfilling lives."
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <GoogleMap />
      <Footer />
    </>);
};

export default Home;