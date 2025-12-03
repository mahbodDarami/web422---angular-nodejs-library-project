import { Component, OnInit, OnDestroy } from '@angular/core';

@Component({
  selector: 'app-landing',
  template: `
    <app-navbar></app-navbar>
    
    <!-- Hero Section with Slideshow -->
    <div class="hero-section">
      <div class="slideshow">
        <div class="slide" [class.active]="currentSlide === 0" style="background-image: url('assets/bg1.png')"></div>
        <div class="slide" [class.active]="currentSlide === 1" style="background-image: url('assets/bg2.png')"></div>
        <div class="slide" [class.active]="currentSlide === 2" style="background-image: url('assets/bg1.png')"></div>
      </div>
      
      <div class="content fade-in-up" [class.visible]="isVisible">
        <h1 class="display-1 fw-bold text-white mb-3" style="text-shadow: 0 0 20px #b026ff;">FUTURE LIBRARY</h1>
        <p class="lead text-white mb-5 fs-3" style="text-shadow: 0 2px 4px black;">Experience the next generation of knowledge.</p>
        <div class="d-flex justify-content-center gap-3">
          <a routerLink="/books" class="btn btn-primary btn-lg glow-button px-5 py-3 fs-5">Explore Books</a>
          <a routerLink="/register" class="btn btn-outline-light btn-lg px-5 py-3 fs-5">Join Now</a>
        </div>
      </div>

      <div class="floating-shapes">
        <div class="shape shape-1"></div>
        <div class="shape shape-2"></div>
        <div class="shape shape-3"></div>
      </div>
    </div>

    <!-- About Section -->
    <div class="section about-section text-white py-5 gradient-bg-1">
      <div class="container">
        <div class="row align-items-center">
          <div class="col-md-6 slide-in-left" id="about-text">
            <h2 class="mb-4 text-primary fw-bold">About Us</h2>
            <p class="fs-5 text-light">Welcome to the Future Library, a digital sanctuary for knowledge seekers. We combine cutting-edge technology with a vast collection of economic masterpieces to provide an unparalleled reading experience.</p>
            <p class="fs-5 text-light">Our mission is to democratize access to wisdom, empowering individuals to shape their financial future.</p>
          </div>
          <div class="col-md-6 text-center slide-in-right" id="about-cube">
            <div class="cube-container">
              <div class="cube">
                <div class="face front">Knowledge</div>
                <div class="face back">Wisdom</div>
                <div class="face right">Future</div>
                <div class="face left">Power</div>
                <div class="face top"></div>
                <div class="face bottom"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Testimonials Section -->
    <div class="section testimonials-section py-5 gradient-bg-2">
      <div class="container">
        <h2 class="text-center text-white mb-5 fw-bold">Student Voices</h2>
        <div class="row">
          <div class="col-md-4 mb-4 fade-in-up testimonial-card">
            <div class="card glass-card h-100 p-4">
              <p class="text-light fs-5 fst-italic">"This library changed my life. The collection of economic books is unmatched!"</p>
              <footer class="blockquote-footer mt-3 text-info">Alex D.</footer>
            </div>
          </div>
          <div class="col-md-4 mb-4 fade-in-up testimonial-card" style="animation-delay: 0.2s">
            <div class="card glass-card h-100 p-4">
              <p class="text-light fs-5 fst-italic">"The user interface is so futuristic and easy to use. I love the dashboard."</p>
              <footer class="blockquote-footer mt-3 text-info">Sarah M.</footer>
            </div>
          </div>
          <div class="col-md-4 mb-4 fade-in-up testimonial-card" style="animation-delay: 0.4s">
            <div class="card glass-card h-100 p-4">
              <p class="text-light fs-5 fst-italic">"Borrowing books has never been this cool. Highly recommended!"</p>
              <footer class="blockquote-footer mt-3 text-info">John K.</footer>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Contact Section -->
    <div class="section contact-section text-white py-5 gradient-bg-1">
      <div class="container text-center">
        <h2 class="mb-5 text-secondary fw-bold">Contact Us</h2>
        <div class="row justify-content-center">
          <div class="col-md-8 fade-in-up">
            <form class="glass-form p-4">
              <div class="row">
                <div class="col-md-6 mb-3">
                  <input type="text" class="form-control contact-input" placeholder="Your Name">
                </div>
                <div class="col-md-6 mb-3">
                  <input type="email" class="form-control contact-input" placeholder="Your Email">
                </div>
              </div>
              <div class="mb-3">
                <textarea class="form-control contact-input" rows="4" placeholder="Your Message"></textarea>
              </div>
              <button type="button" class="btn btn-secondary w-100 py-2 fs-5">Send Message</button>
            </form>
          </div>
        </div>
      </div>
    </div>
    
    <app-footer></app-footer>
  `,
  styles: [`
    .hero-section {
      height: 100vh;
      position: relative;
      overflow: hidden;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .slideshow {
      position: absolute; top: 0; left: 0; width: 100%; height: 100%; z-index: 0;
    }
    .slide {
      position: absolute; top: 0; left: 0; width: 100%; height: 100%;
      background-size: cover; background-position: center;
      opacity: 0; transition: opacity 1.5s ease-in-out;
    }
    .slide.active { opacity: 1; }
    
    .content { position: relative; z-index: 2; text-align: center; }
    
    .glass-card {
      background: rgba(255, 255, 255, 0.05);
      backdrop-filter: blur(5px);
      border: 1px solid rgba(255, 255, 255, 0.1);
      transition: transform 0.3s;
      &:hover { transform: translateY(-10px); background: rgba(255, 255, 255, 0.1); }
    }

    .glass-form {
      background: rgba(26, 26, 36, 0.6);
      backdrop-filter: blur(10px);
      border-radius: 15px;
      border: 1px solid rgba(255, 255, 255, 0.1);
    }

    .contact-input {
      background-color: rgba(255, 255, 255, 0.1) !important;
      border: 1px solid rgba(255, 255, 255, 0.3) !important;
      color: white !important;
      
      &::placeholder {
        color: rgba(255, 255, 255, 0.6) !important;
      }
      
      &:focus {
        background-color: rgba(255, 255, 255, 0.15) !important;
        border-color: #b026ff !important;
        box-shadow: 0 0 10px rgba(176, 38, 255, 0.3) !important;
        color: white !important;
      }
    }

    .cube-container { perspective: 1000px; height: 200px; display: flex; align-items: center; justify-content: center; }
    .cube {
      width: 100px; height: 100px; position: relative; transform-style: preserve-3d;
      animation: rotate 10s infinite linear;
    }
    .face {
      position: absolute; width: 100px; height: 100px;
      background: rgba(176, 38, 255, 0.2); border: 1px solid #00f0ff;
      display: flex; align-items: center; justify-content: center;
      font-weight: bold; color: #fff;
    }
    .front { transform: translateZ(50px); }
    .back { transform: rotateY(180deg) translateZ(50px); }
    .right { transform: rotateY(90deg) translateZ(50px); }
    .left { transform: rotateY(-90deg) translateZ(50px); }
    .top { transform: rotateX(90deg) translateZ(50px); }
    .bottom { transform: rotateX(-90deg) translateZ(50px); }
    @keyframes rotate { from { transform: rotateX(0) rotateY(0); } to { transform: rotateX(360deg) rotateY(360deg); } }
    
    .text-light {
      color: #e0e0e0 !important;
    }
  `]
})
export class LandingComponent implements OnInit, OnDestroy {
  currentSlide = 0;
  slideInterval: any;
  isVisible = false;

  ngOnInit() {
    this.startSlideshow();
    setTimeout(() => this.isVisible = true, 100);
    this.setupIntersectionObserver();
  }

  ngOnDestroy() {
    if (this.slideInterval) clearInterval(this.slideInterval);
  }

  startSlideshow() {
    this.slideInterval = setInterval(() => {
      this.currentSlide = (this.currentSlide + 1) % 3;
    }, 5000);
  }

  setupIntersectionObserver() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.fade-in-up, .slide-in-left, .slide-in-right').forEach(el => observer.observe(el));
  }
}
