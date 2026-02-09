document.addEventListener('DOMContentLoaded', () => {
  const sidebar = document.getElementById("sidebar");
  const toggleBtn = document.getElementById("toggleBtn");

  /* =====================
     SIDEBAR TOGGLE
  ===================== */
  if (toggleBtn && sidebar) {
    toggleBtn.addEventListener("click", () => {
      sidebar.classList.toggle("collapsed");
    });
  }

  /* =====================
     ACCORDION MENU
  ===================== */
  document.querySelectorAll(".module-btn").forEach(btn => {
    btn.addEventListener("click", () => {

      // If sidebar is collapsed, don't open accordion
      if (sidebar && sidebar.classList.contains("collapsed")) return;

      const module = btn.parentElement;

      // Close other modules
      document.querySelectorAll(".module").forEach(m => {
        if (m !== module) {
          m.classList.remove("open");
        }
      });

      // Toggle current module
      module.classList.toggle("open");
    });
  });

  /* =====================
     CONTENT SWITCHING
  ===================== */
  document.querySelectorAll('.sidebar-nav a[data-target]').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      
      const targetId = link.getAttribute('data-target');
      const targetSection = document.getElementById(targetId);
      
      if (targetSection) {
        // Hide all content sections
        document.querySelectorAll('.content-section').forEach(section => {
          section.classList.remove('active');
        });
        
        // Show target content section
        targetSection.classList.add('active');
        
        // Optional: Close sidebar on mobile after selection if needed
        // if (window.innerWidth <= 768) {
        //   sidebar.classList.add('collapsed');
        // }
      }
    });
  });
});
