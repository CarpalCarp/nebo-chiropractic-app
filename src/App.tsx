import type { Component } from 'solid-js';
import { Route, Router } from '@solidjs/router';
import AboutUs from './components/about-us/AboutUs';
import Home from './components/home/Home';
import PrivacyPolicy from './components/privacy-policy/PrivacyPolicy';
import OfficeHours from './components/office-hours/OfficeHours';

const App: Component = () => {

  return (
    <Router>
      <Route path="/" component={Home} />
      <Route path="/about-us" component={AboutUs} />
      <Route path="/privacy-policy" component={PrivacyPolicy} />
      <Route path="/office-hours" component={OfficeHours} />
    </Router>
  );
};

export default App;
