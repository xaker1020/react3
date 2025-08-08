import './App.css'


function App() {
  return (
    <div>
    
  <nav class="navbar">
    <div class="logo">Nexcent</div>
    <ul>
      <li>Home</li>
      <li>Features</li>
      <li>Community</li>
      <li>Blog</li>
      <li>Pricing</li>
    </ul>
    <button>Register Now</button>
  </nav>


  <section class="hero-section">
    <div class="hero-text">
      <h1>Lessons and insights <br /><span>from 8 years</span></h1>
      <p>Where to grow your business as a photographer: site or social media?</p>
      <button>Register</button>
    </div>
    <div class="hero-img">
      <img src="./as.png" alt="Hero Image" />
    </div>
  </section>


  <section class="clients-section">
    <h2>Our Clients</h2>
    <p>We have been working with some Fortune 500+ clients</p>
    <div class="clients-logos">
      <img src="./Logo (3).png" alt="Client 1" />
      <img src="./Logo (4).png" alt="Client 2" />
      <img src="./Logo (6).png" alt="Client 3" />
      <img src="./Logo (7).png" alt="Client 4" />
    </div>
  </section>


  <section class="features-section">
    <div class="feature-box">
      <h3>Membership Organisations</h3>
      <p>Our membership management software provides full automation of membership renewals and payments.</p>
    </div>
    <div class="feature-box">
      <h3>National Associations</h3>
      <p>Our membership management software provides full automation of membership renewals and payments.</p>
    </div>
    <div class="feature-box">
      <h3>Clubs And Groups</h3>
      <p>Our membership management software provides full automation of membership renewals and payments.</p>
    </div>
  </section>


  <footer class="footer-section">
    <p>© 2025 Nexcent. All rights reserved.</p>
  </footer>

    </div>
  )
}

export default App
