import React from "react";
import "./App.css";

// HOC wrapped components
import ShankarHoc from "./HOC/WrappedComponents/ShankarHoc";
import KukuHoc from "./HOC/WrappedComponents/KukuHoc";
import NikkuHoc from "./HOC/WrappedComponents/NikkuHoc";

// Router components
import {
  BrowserRouter as Router,
  Route,
  Switch,
  Redirect
} from "react-router-dom";

// UI Components
import Header from "./components/Header";
import Nav from "./components/Nav";
import Copy from "./components/Copy";

/**
 * Main App component
 * Demonstrates React Router with HOC-wrapped components
 * Each route renders a family member component enhanced by the Family HOC
 */
function App() {
  return (
    <div className="App">
      <Router>
        <Header />
        <Nav />

        <main className="container" role="main">
          <Switch>
            {/* Family member routes */}
            <Route
              path="/shan"
              component={ShankarHoc}
              exact
            />
            <Route
              path="/kuk"
              component={KukuHoc}
              exact
            />
            <Route
              path="/nik"
              component={NikkuHoc}
              exact
            />

            {/* Default redirect to Shankar */}
            <Route exact path="/">
              <Redirect to="/shan" />
            </Route>

            {/* 404 fallback */}
            <Route>
              <div className="text-center mt-5">
                <h2>Page Not Found</h2>
                <p>The requested page does not exist.</p>
              </div>
            </Route>
          </Switch>

          {/* Utility component */}
          <Copy />
        </main>
      </Router>
    </div>
  );
}

export default App;
