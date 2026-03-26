import { createSignal, type Component } from 'solid-js';

type LocationKey = "payson" | "price";

const GoogleMap: Component = () => {

  const [location, setLocation] = createSignal<LocationKey>("payson");

  const locations: Record<LocationKey, string> = {
    payson: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d110873.72398402142!2d-111.80284433423047!3d40.04101700974723!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x874da448ec055515%3A0xf87c3855a4b5d27a!2s675%20S%20100%20W%20%234%2C%20Payson%2C%20UT%2084651!5e0!3m2!1sen!2sus!4v1769532780016!5m2!1sen!2sus",
    price: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d84012.60423063344!2d-110.85959300327778!3d39.619576461227375!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x874eb94cf7140bdb%3A0xf4b9ff27e6a1e7da!2s790%20N%20Cedar%20Hills%20Dr%2C%20Price%2C%20UT%2084501!5e0!3m2!1sen!2sus!4v1774479858981!5m2!1sen!2sus"
  };

  return (
    <div id="locations" class="py-5">
      {/* 1. Header & Buttons - Stays in a standard container */}
      <div class="container text-center mb-4">
        <h2 class="fw-bold">Find an Office Near You</h2>
        <div class="btn-group mt-3 shadow-sm" role="group">
          <button
            class={`btn px-4 ${location() === 'payson' ? 'btn-primary' : 'btn-outline-primary'}`}
            onClick={() => setLocation("payson")}
          >
            Payson Office
          </button>
          <button
            class={`btn px-4 ${location() === 'price' ? 'btn-primary' : 'btn-outline-primary'}`}
            onClick={() => setLocation("price")}
          >
            Price Office
          </button>
        </div>
      </div>

      {/* 2. Full Width Map - Outside the container */}
      <div class="container-fluid px-0 overflow-hidden shadow-sm border-top border-bottom">
        <iframe
          src={locations[location()]}
          width="100%"
          height="500" // Slightly taller looks better for full-width
          style={{ border: 0, display: "block" }} // Remove bottom gap
          allowfullscreen={true}
          loading="lazy"
          referrerpolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>
    </div>
  );
};

export default GoogleMap;

