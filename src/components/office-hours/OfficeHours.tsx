import { Component } from "solid-js";
import Footer from "../footer/Footer";
import GoogleMap from "../google-map/GoogleMap";
import Navigation from "../navigation/Navigation";
import './OfficeHours.scss';

const OfficeHours: Component = () => {
  return (
    <>
      <Navigation></Navigation>
      <div class="row justify-content-md-center">
        <div class="col-md-4">
          <h5>Payson Office Hours</h5>
          <table class="table table-striped">
            <tbody>
              <tr>
                <td>Monday</td>
                <td>8am - 1pm</td>
                <td>3pm - 6pm</td>
              </tr>
              <tr>
                <td>Tuesday</td>
                <td></td>
                <td></td>
              </tr>
              <tr>
                <td>Wednesday</td>
                <td>8am - 1pm</td>
                <td>3pm - 6pm</td>
              </tr>
              <tr>
                <td>Thursday</td>
                <td>8am - 1pm</td>
                <td>3pm - 6pm</td>
              </tr>
              <tr>
                <td>Friday</td>
                <td>8am - 12pm</td>
                <td></td>
              </tr>
            </tbody>
          </table>
        </div>
        <div class="col-md-4">
          <h5>Price Office Hours</h5>
          <table class="table table-striped">
            <tbody>
              <tr>
                <td>Monday</td>
                <td></td>
                <td></td>
              </tr>
              <tr>
                <td>Tuesday</td>
                <td>8am - 2pm</td>
                <td></td>
              </tr>
              <tr>
                <td>Wednesday</td>
                <td></td>
                <td></td>
              </tr>
              <tr>
                <td>Thursday</td>
                <td></td>
                <td></td>
              </tr>
              <tr>
                <td>Friday</td>
                <td></td>
                <td></td>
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
