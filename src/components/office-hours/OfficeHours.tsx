import { Component } from "solid-js";
import Footer from "../footer/Footer";
import GoogleMap from "../google-map/GoogleMap";
import Navigation from "../navigation/Navigation";
import './OfficeHours.scss';

const OfficeHours: Component = () => {
  return (
    <>
      <Navigation></Navigation>
      <div class="row bg-white justify-content-center gx-0 gx-md-4">
        <div class="col-12 col-md-5 col-lg-4 mb-4">
          <h5 class="text-center">Payson Office Hours</h5>
          <table class="table table-striped">
            <tbody>
              <tr>
                <td class="day-col">Monday</td>
                <td class="text-center time-col">8am - 1pm</td>
                <td class="text-center time-col">3pm - 6pm</td>
              </tr>
              <tr>
                <td class="day-col">Tuesday</td>
                <td class="text-center time-col">-</td>
                <td class="text-center time-col">-</td>
              </tr>
              <tr>
                <td class="day-col">Wednesday</td>
                <td class="text-center time-col">8am - 1pm</td>
                <td class="text-center time-col">3pm - 6pm</td>
              </tr>
              <tr>
                <td class="day-col">Thursday</td>
                <td class="text-center time-col">8am - 1pm</td>
                <td class="text-center time-col">3pm - 6pm</td>
              </tr>
              <tr>
                <td class="day-col">Friday</td>
                <td class="text-center time-col">8am - 12pm</td>
                <td class="text-center time-col">-</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div class="col-12 col-md-5 col-lg-4 mb-4">
          <h5 class="text-center">Price Office Hours</h5>
          <table class="table table-striped">
            <tbody>
              <tr>
                <td class="day-col">Monday</td>
                <td class="text-center time-col">-</td>
                <td class="text-center time-col">-</td>
              </tr>
              <tr>
                <td class="day-col">Tuesday</td>
                <td class="text-center time-col">8am - 2pm</td>
                <td class="text-center time-col">-</td>
              </tr>
              <tr>
                <td class="day-col">Wednesday</td>
                <td class="text-center time-col">-</td>
                <td class="text-center time-col">-</td>
              </tr>
              <tr>
                <td class="day-col">Thursday</td>
                <td class="text-center time-col">-</td>
                <td class="text-center time-col">-</td>
              </tr>
              <tr>
                <td class="day-col">Friday</td>
                <td class="text-center time-col">-</td>
                <td class="text-center time-col">-</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
      <GoogleMap></GoogleMap>
      <Footer></Footer>
    </>
  )
};

export default OfficeHours;
