// Wait for DOM to be fully loaded
document.addEventListener("DOMContentLoaded", function () {
  // ========== NAVIGATION ACTIVE STATE ==========
  const navLinks = document.querySelectorAll(".nav-menu a");
  const currentPage = document.body.getAttribute("data-current-page");

  // Function to set active nav link
  function setActiveNavLink(page) {
    // Remove active class from all links
    navLinks.forEach((link) => link.classList.remove("active"));

    // Add active class to the current page link
    const activeLink = document.querySelector(`a[data-page="${page}"]`);
    if (activeLink) {
      activeLink.classList.add("active");
    }

    // Store active page in localStorage
    localStorage.setItem("activeNavPage", page);
  }

  // Set active link based on current page on load
  if (currentPage) {
    setActiveNavLink(currentPage);
  } else {
    // Check if there's a stored active page
    const storedActivePage = localStorage.getItem("activeNavPage");
    if (storedActivePage) {
      setActiveNavLink(storedActivePage);
    }
  }

  // Handle nav link clicks
  navLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      const page = this.getAttribute("data-page");

      // If clicking Message Us on same page, don't prevent default
      if (page === "message" && currentPage === "home") {
        setActiveNavLink("message");
        return;
      }

      // For other links, store the page before navigation
      if (page) {
        localStorage.setItem("activeNavPage", page);
        setActiveNavLink(page);
      }
    });
  });

  // ========== NAVIGATION ==========
  const hamburger = document.querySelector(".hamburger");
  const navMenu = document.querySelector(".nav-menu");

  // Toggle mobile menu
  if (hamburger) {
    hamburger.addEventListener("click", function () {
      navMenu.classList.toggle("active");
    });
  }

  // Close mobile menu when clicking a link
  navLinks.forEach((link) => {
    link.addEventListener("click", function () {
      navMenu.classList.remove("active");
    });
  });

  // ========== ACTIVE NAV LINK ON SCROLL ==========
  // Update active nav on scroll (for Message Us section on home page)
  window.addEventListener("scroll", function () {
    if (currentPage !== "home") return; // Only apply scroll behavior on home page

    const messageSection = document.getElementById("message");
    if (!messageSection) return;

    const scrollY = window.pageYOffset;
    const messageSectionTop = messageSection.offsetTop - 100;
    const messageSectionBottom =
      messageSectionTop + messageSection.offsetHeight;

    // If user scrolls to message section, activate Message Us link
    if (scrollY > messageSectionTop && scrollY <= messageSectionBottom) {
      setActiveNavLink("message");
    } else if (scrollY < messageSectionTop) {
      // If scrolled back up, activate Home link
      setActiveNavLink("home");
    }
  });

  // ========== USER NAME INPUT ==========
  const userName = document.getElementById("userName");

  // Check if name is stored in localStorage
  const storedName = localStorage.getItem("userName");

  if (userName) {
    if (storedName) {
      // If name exists in localStorage, use it
      userName.textContent = storedName;
    } else {
      // If no stored name, prompt user automatically
      const name = prompt("Please enter your name:");
      if (name && name.trim() !== "") {
        userName.textContent = name.trim();
        localStorage.setItem("userName", name.trim());
      }
    }
  }

  // ========== PROFILE PAGE NAVIGATION ==========
  const profileLink = document.getElementById("profileLink");
  const profilePage = document.getElementById("profilePage");
  const closeProfile = document.getElementById("closeProfile");

  // Open profile page
  if (profileLink) {
    profileLink.addEventListener("click", function (e) {
      e.preventDefault();
      profilePage.classList.add("active");
      document.body.style.overflow = "hidden";
    });
  }

  // Close profile page
  if (closeProfile) {
    closeProfile.addEventListener("click", function () {
      profilePage.classList.remove("active");
      document.body.style.overflow = "auto";
    });
  }

  // ========== FORM VALIDATION ==========
  const contactForm = document.getElementById("contactForm");
  const resultBox = document.getElementById("result");

  console.log("Contact Form:", contactForm);
  console.log("Result Box:", resultBox);

  if (!resultBox) {
    console.error("Result box element not found!");
  }

  if (!contactForm) {
    console.error("Contact form element not found!");
  }

  // Form validation rules
  const validationRules = {
    name: {
      validate: (value) => {
        if (!value.trim()) return "Name is required";
        if (value.trim().length < 3)
          return "Name must be at least 3 characters";
        if (!/^[a-zA-Z\s]+$/.test(value))
          return "Name can only contain letters and spaces";
        return "";
      },
    },
    birthdate: {
      validate: (value) => {
        if (!value) return "Birth date is required";
        const birthDate = new Date(value);
        const today = new Date();
        const age = today.getFullYear() - birthDate.getFullYear();
        if (age < 13) return "You must be at least 13 years old";
        if (age > 120) return "Please enter a valid birth date";
        return "";
      },
    },
    gender: {
      validate: () => {
        const gender = document.querySelector('input[name="gender"]:checked');
        if (!gender) return "Please select a gender";
        return "";
      },
    },
    email: {
      validate: (value) => {
        if (!value.trim()) return "Email is required";
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value))
          return "Please enter a valid email address";
        return "";
      },
    },
    phone: {
      validate: (value) => {
        if (!value.trim()) return "Phone number is required";
        const phoneRegex = /^[0-9]{10,15}$/;
        const cleanPhone = value.replace(/[\s\-\(\)]/g, "");
        if (!phoneRegex.test(cleanPhone))
          return "Please enter a valid phone number (10-15 digits)";
        return "";
      },
    },
    pesan: {
      validate: (value) => {
        if (!value.trim()) return "Pesan is required";
        if (value.trim().length < 10)
          return "Pesan must be at least 10 characters";
        return "";
      },
    },
  };

  // Real-time validation
  Object.keys(validationRules).forEach((fieldName) => {
    const field = document.getElementById(fieldName);
    if (field) {
      field.addEventListener("blur", function () {
        validateField(fieldName);
      });

      field.addEventListener("input", function () {
        const errorElement = document.getElementById(fieldName + "Error");
        if (errorElement && errorElement.textContent) {
          validateField(fieldName);
        }
      });
    }
  });

  // Validate gender on change
  const genderInputs = document.querySelectorAll('input[name="gender"]');
  genderInputs.forEach((input) => {
    input.addEventListener("change", function () {
      validateField("gender");
    });
  });

  // Validate individual field
  function validateField(fieldName) {
    const field = document.getElementById(fieldName);
    const errorElement = document.getElementById(fieldName + "Error");

    let value = "";
    if (fieldName === "gender") {
      const gender = document.querySelector('input[name="gender"]:checked');
      value = gender ? gender.value : "";
    } else {
      value = field.value;
    }

    const errorMessage = validationRules[fieldName].validate(value);

    if (errorElement) {
      errorElement.textContent = errorMessage;
    }

    if (field) {
      if (errorMessage) {
        field.style.borderColor = "#e74c3c";
      } else {
        field.style.borderColor = "#2ecc71";
      }
    }

    return errorMessage === "";
  }

  // Form submission
  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();

      console.log("Form submitted!");

      // Validate all fields
      let isValid = true;
      Object.keys(validationRules).forEach((fieldName) => {
        if (!validateField(fieldName)) {
          isValid = false;
        }
      });

      if (!isValid) {
        alert("Please fix the errors in the form before submitting.");
        return;
      }

      // Get form values
      const formData = {
        name: document.getElementById("name").value.trim(),
        birthdate: document.getElementById("birthdate").value,
        gender: document.querySelector('input[name="gender"]:checked').value,
        email: document.getElementById("email").value.trim(),
        phone: document.getElementById("phone").value.trim(),
        pesan: document.getElementById("pesan").value.trim(),
      };

      console.log("Form data:", formData);
      console.log("Result box element:", resultBox);

      // Calculate age
      const birthDate = new Date(formData.birthdate);
      const today = new Date();
      const age = today.getFullYear() - birthDate.getFullYear();
      const monthDiff = today.getMonth() - birthDate.getMonth();
      const finalAge =
        monthDiff < 0 ||
        (monthDiff === 0 && today.getDate() < birthDate.getDate())
          ? age - 1
          : age;

      // Format date
      const formattedDate = new Date(formData.birthdate).toLocaleDateString(
        "id-ID",
        {
          day: "2-digit",
          month: "long",
          year: "numeric",
        },
      );

      // Display result
      resultBox.innerHTML = `
                <p><strong>Current Time:</strong> ${new Date().toLocaleString(
                  "id-ID",
                  {
                    weekday: "long",
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                    second: "2-digit",
                  },
                )}</p>
                <hr style="margin: 1rem 0; border: none; border-top: 1px solid #ddd;">
                <p><strong>Nama:</strong> ${formData.name}</p>
                <p><strong>Tanggal Lahir:</strong> ${formattedDate} (${finalAge} tahun)</p>
                <p><strong>Jenis Kelamin:</strong> ${formData.gender}</p>
                <p><strong>Email:</strong> ${formData.email}</p>
                <p><strong>Phone:</strong> ${formData.phone}</p>
                <p><strong>Pesan:</strong> ${formData.pesan}</p>
            `;

      console.log("Data has been inserted into resultBox");
      console.log("Result box content:", resultBox.innerHTML);

      // Store name in localStorage
      localStorage.setItem("userName", formData.name);

      // Update welcome message
      userName.textContent = formData.name;

      // Highlight the result container
      const resultContainer = document.getElementById("resultContainer");
      if (resultContainer) {
        resultContainer.style.border = "2px solid #667eea";
        resultContainer.style.backgroundColor = "#f0f4ff";
        setTimeout(() => {
          resultContainer.style.border = "2px solid #e0e0e0";
          resultContainer.style.backgroundColor = "#f9f9f9";
        }, 3000);
      }

      // Scroll to result
      resultBox.scrollIntoView({ behavior: "smooth", block: "center" });

      // Show success message
      alert(
        "Form berhasil disubmit! Data Anda telah ditampilkan di kolom Submitted Information.",
      );

      // Reset form
      contactForm.reset();

      // Reset border colors
      Object.keys(validationRules).forEach((fieldName) => {
        const field = document.getElementById(fieldName);
        const errorElement = document.getElementById(fieldName + "Error");
        if (field) {
          field.style.borderColor = "#ddd";
        }
        if (errorElement) {
          errorElement.textContent = "";
        }
      });
    });
  }

  // ========== SMOOTH SCROLLING ==========
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      const href = this.getAttribute("href");
      if (href !== "#profile" && href.length > 1) {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
          target.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
        }
      }
    });
  });
});
