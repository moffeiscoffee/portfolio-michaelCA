function toggleTheme() {
          const page = document.documentElement;
          
          if (page.getAttribute("data-bs-theme") === "dark") {
              page.setAttribute("data-bs-theme", "light");
          } else {
              page.setAttribute("data-bs-theme", "dark");
          }
      }