import React, { useState } from 'react'
import { Link } from "react-router";
function Home() {
  

  return (
    <>
    {/* <!-- Hero Section --> */}
  <section class="bg-dark text-white text-center py-5">
    <div class="container">
      <h1 class="display-4 fw-bold">
        Create High-Converting Ads in Seconds — Powered by AI
      </h1>
      <p class="lead mt-3">
        No design or copywriting needed. Just enter your product and let Growly do the rest.
      </p>
      <Link to="/contact" class="btn btn-primary btn-lg mt-3">
        Book Free Demo
      </Link>
    </div>
  </section>

  {/* <!-- How It Works --> */}
  <section class="py-5 bg-light">
    <div class="container">
      <h2 class="text-center mb-5">How It Works</h2>
      <div class="row text-center">
        <div class="col-md-4">
          <div class="fs-1 mb-3">📝</div>
          <h5>Step 1: Input</h5>
          <p>Enter your product details in simple form.</p>
        </div>
        <div class="col-md-4">
          <div class="fs-1 mb-3">🤖</div>
          <h5>Step 2: AI Processing</h5>
          <p>Our AI generates ad creatives instantly.</p>
        </div>
        <div class="col-md-4">
          <div class="fs-1 mb-3">🚀</div>
          <h5>Step 3: Output</h5>
          <p>Download and use your ready-to-go ads.</p>
        </div>
      </div>
    </div>
  </section>

  {/* <!-- Key Features --> */}
  <section class="bg-dark text-white text-center py-5">
    <div class="container">
      <h2 class="text-center mb-5">Key Features</h2>
      <div class="row text-center">
        <div class="col-md-4">
          <div class="fs-1 mb-3">🎨</div>
          <h5>AI Creative Generator</h5>
          <p>Beautiful ad creatives with zero design skills.</p>
        </div>
        <div class="col-md-4">
          <div class="fs-1 mb-3">📝</div>
          <h5>Headline Optimizer</h5>
          <p>Maximize engagement with AI-powered headlines.</p>
        </div>
        <div class="col-md-4">
          <div class="fs-1 mb-3">📦</div>
          <h5>Export Ad Formats</h5>
          <p>Get ads in all popular formats instantly.</p>
        </div>
      </div>
    </div>
  </section>
    
    </>
  )
}

export default Home
