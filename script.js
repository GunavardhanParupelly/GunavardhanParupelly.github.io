document.addEventListener('DOMContentLoaded', () => {
  // ==========================================
  // NAVBAR SCROLL EFFECT
  // ==========================================
  const navbar = document.getElementById('main-navbar');
  
  const handleScroll = () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };
  
  window.addEventListener('scroll', handleScroll);
  // Run once on load just in case page is refreshed while scrolled down
  handleScroll();

  // ==========================================
  // MOBILE MENU TOGGLE
  // ==========================================
  const menuHamburger = document.getElementById('menu-hamburger');
  const navLinksList = document.getElementById('nav-links-list');
  const navLinks = document.querySelectorAll('#nav-links-list a');

  const toggleMenu = () => {
    menuHamburger.classList.toggle('active');
    navLinksList.classList.toggle('active');
  };

  const closeMenu = () => {
    menuHamburger.classList.remove('active');
    navLinksList.classList.remove('active');
  };

  menuHamburger.addEventListener('click', toggleMenu);
  
  // Close menu when clicking on a link
  navLinks.forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  // ==========================================
  // SCROLL-TRIGGERED REVEAL ANIMATION
  // ==========================================
  const revealElements = document.querySelectorAll('.reveal');

  const revealOnScroll = () => {
    const triggerBottom = (window.innerHeight / 5) * 4.5;

    revealElements.forEach(element => {
      const elementTop = element.getBoundingClientRect().top;

      if (elementTop < triggerBottom) {
        element.classList.add('active');
      }
    });
  };

  window.addEventListener('scroll', revealOnScroll);
  // Initial check
  revealOnScroll();
  // ==========================================
  // ARCHITECTURE ACCORDION TOGGLE
  // ==========================================
  const archAccordions = document.querySelectorAll('.arch-accordion');
  archAccordions.forEach(accordion => {
    const toggleBtn = accordion.querySelector('.arch-toggle');
    toggleBtn.addEventListener('click', () => {
      accordion.classList.toggle('active');
    });
  });

  // ==========================================
  // VIDEO MODAL / LIGHTBOX
  // ==========================================
  const videoModal = document.getElementById('video-modal');
  const modalVideo = document.getElementById('modal-video');
  const modalCloseBtn = document.getElementById('modal-close-btn');
  const videoButtons = document.querySelectorAll('.btn-video');

  console.log("Video modal elements found:", {
    videoModal: !!videoModal,
    modalVideo: !!modalVideo,
    modalCloseBtn: !!modalCloseBtn,
    buttonsCount: videoButtons.length
  });

  videoButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      console.log("Watch Demo Video button clicked!", e);
      try {
        const videoSrc = btn.getAttribute('data-video');
        console.log("Loading video source:", videoSrc);
        
        modalVideo.src = videoSrc;
        videoModal.classList.add('active');
        console.log("Added 'active' class to modal, calling play()...");
        
        const playPromise = modalVideo.play();
        if (playPromise !== undefined) {
          playPromise.then(() => {
            console.log("Video playback started successfully.");
          }).catch(error => {
            console.warn("Autoplay block or playback error:", error);
          });
        }
      } catch (err) {
        console.error("Error opening video modal:", err);
      }
    });
  });

  const closeModal = () => {
    console.log("Closing video modal...");
    videoModal.classList.remove('active');
    modalVideo.pause();
    modalVideo.src = "";
  };

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', closeModal);
  }

  // Close modal when clicking outside the video container
  videoModal.addEventListener('click', (e) => {
    if (e.target === videoModal) {
      console.log("Clicked outside video container.");
      closeModal();
    }
  });

  // Close modal on escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && videoModal.classList.contains('active')) {
      console.log("Escape key pressed.");
      closeModal();
    }
  });
});


