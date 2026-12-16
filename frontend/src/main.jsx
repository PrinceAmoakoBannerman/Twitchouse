import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout.jsx";
import Home from "./pages/Home.jsx";
import { About, CampusNetwork, Contact, NotFound, Privacy, Services } from "./pages/Pages.jsx";
import { Blog, BlogPost, CaseStudy, OurWork } from "./pages/WorkAndBlog.jsx";
import { initAnalytics } from "./seo.js";
import "./styles.css";

initAnalytics();

// Fade out the loading screen once the page (images included) has loaded.
function hidePreloader() {
  const el = document.getElementById("preloader");
  if (!el) return;
  el.classList.add("done");
  setTimeout(() => el.remove(), 500);
}
const shownAt = performance.now();
const finish = () => setTimeout(hidePreloader, Math.max(0, 700 - (performance.now() - shownAt)));
if (document.readyState === "complete") finish();
else window.addEventListener("load", finish);
setTimeout(hidePreloader, 6000); // never block the page on a slow image

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="services" element={<Services />} />
          <Route path="campus-network" element={<CampusNetwork />} />
          <Route path="our-work" element={<OurWork />} />
          <Route path="our-work/:slug" element={<CaseStudy />} />
          <Route path="blog" element={<Blog />} />
          <Route path="blog/:slug" element={<BlogPost />} />
          <Route path="contact" element={<Contact />} />
          <Route path="privacy" element={<Privacy />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
