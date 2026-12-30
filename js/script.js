  AOS.init();

// Wait for the document to be fully loaded
document.addEventListener("DOMContentLoaded", function() {
  let lastscrollDown = 0;
  const header = document.querySelector('header');
  const headerHeight = header.offsetHeight; // Get the natural height of the header
  const scrollThreshold = 200; // The distance to scroll before hiding the header

  window.addEventListener('scroll', function() {
      // Get the current scroll position from the top of the page
      let scrollDown = window.pageYOffset || document.documentElement.scrollDown;

      // Check if we have scrolled past the threshold
      if (scrollDown > scrollThreshold) {
          // Check scroll direction
          if (scrollDown < lastscrollDown) {
              // Scrolling Down: Hide the header by moving it above the viewport
              header.style.top = `-${headerHeight}px`;
          } else {
              // Scrolling Up: Show the header by bringing it back to the top
              header.style.top = '0';
          }
      } else {
          // If we are near the top of the page, always show the header
          header.style.top = '0';
      }

      // Update the last scroll position
      // We use "Math.max" to handle potential negative values in some browsers/devices
      lastscrollDown = Math.max(0, scrollDown);
  }, false);
});

$(".logos_slider").owlCarousel({
  rtl: true,
  loop: true,
  margin: 20,
  nav: false,
  dots:false,
  autoplay: true,
  autoplayTimeout: 3000,
  autoplayHoverPause: true,
  responsive: {
    0: {
      items: 2
    },
    480: {
      items: 2
    },
    768: {
      items: 3
    },
    992: {
      items: 4
    }
  }
});

$(".users_slider").owlCarousel({
  rtl: true,
  loop: true,
  margin: 40,
  nav: true,
  dots:false,
  autoplay: true,
  autoplayTimeout: 3000,
  autoplayHoverPause: true,
  navText: [
    '<i class="bi bi-arrow-right"></i>',
    '<i class="bi bi-arrow-left"></i>',
  ],
  responsive: {
    0: {
      items: 1
    },
    480: {
      items: 2
    },
    768: {
      items: 3
    }
  }
});



function animateValue(obj, start, end, duration) {
    let startTimestamp = null;
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        let value = Math.floor(progress * (end - start) + start);
        
        // For the '05+' stat, ensure we display '05' at the end.
        if (obj.getAttribute('data-target') === '5') {
            // Check if the value is less than 10, and if so, prepend a '0'
            obj.textContent = value < 10 ? '0' + value : value;
        } else {
            obj.textContent = value;
        }

        if (progress < 1) {
            window.requestAnimationFrame(step);
        }
    };
    window.requestAnimationFrame(step);
}

// Intersection Observer API لانتظار ظهور العنصر في الشاشة
document.addEventListener('DOMContentLoaded', () => {
    const statsBox = document.querySelector('.yellow-stats-box');
    
    if (!statsBox) {
        console.error("Yellow stats box element not found.");
        return;
    }

    // خيارات المراقب: سيتم تشغيل العد عندما يكون 50% من العنصر مرئيًا
    const observerOptions = {
        rootMargin: '0px',
        threshold: 0.5 
    };

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // إيقاف المراقبة لمنع تكرار العد عند التمرير لأعلى ولأسفل
                observer.unobserve(entry.target);

                // العثور على جميع عناصر العداد داخل مربع الإحصائيات
                const counters = entry.target.querySelectorAll('.counter');
                
                counters.forEach(counter => {
                    const target = parseInt(counter.getAttribute('data-target'));
                    const duration = 2000; // مدة العد 2 ثانية
                    animateValue(counter, 0, target, duration);
                });
            }
        });
    }, observerOptions);

    // بدء مراقبة مربع الإحصائيات
    observer.observe(statsBox);

    // تعيين جميع العدادات إلى القيمة الأولية '0' قبل بدء العد
    statsBox.querySelectorAll('.counter').forEach(counter => {
        counter.textContent = '0';
    });
});

function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}