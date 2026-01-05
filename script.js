document.addEventListener("DOMContentLoaded", () => {

  const registerButtons = document.querySelectorAll("#registerBtn, #registerBtn2");
  registerButtons.forEach((button) => {
    button.addEventListener("click", () => {

      window.location.href = "register.html";
    });
  });

  
  const paymentForm = document.getElementById("paymentForm");
  if (paymentForm) {
    paymentForm.addEventListener("submit", (event) => {
      event.preventDefault();
      alert("✅ Payment Successful! Thank you for registering for the webinar.");
     
      window.location.href = "index.html";
    });
  }
});
document.addEventListener("DOMContentLoaded", () => {
  const body = document.body;

  
  body.classList.add("fade-in");

  const registerButtons = document.querySelectorAll("#registerBtn, #registerBtn2");
  registerButtons.forEach((button) => {
    button.addEventListener("click", (e) => {
      e.preventDefault();
      body.classList.add("fade-out");
      setTimeout(() => {
        window.location.href = "register.html";
      }, 500);
    });
  });

  
  const paymentForm = document.getElementById("paymentForm");
  if (paymentForm) {
    paymentForm.addEventListener("submit", (event) => {
      event.preventDefault();
      alert("✅ Payment Successful! Thank you for registering for the webinar.");
      body.classList.add("fade-out");
      setTimeout(() => {
        window.location.href = "index.html";
      }, 500);
    });
  }
});
function showImage(imagePath) {
  const display = document.getElementById('image-display');
  const existingImg = display.querySelector('img');

  // If there's an image, fade it out first
  if (existingImg) {
    existingImg.classList.remove('fade-in');
    existingImg.classList.add('fade-out');

    // Wait for fade-out to finish, then replace image
    setTimeout(() => {
      existingImg.src = imagePath;
      existingImg.classList.remove('fade-out');
      existingImg.classList.add('fade-in');
    }, 300); // matches CSS fade-out duration
  } else {
    // First image load
    const newImg = document.createElement('img');
    newImg.src = imagePath;
    newImg.alt = 'Program Image';
    newImg.classList.add('program-image', 'fade-in');
    display.appendChild(newImg);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  // Buttons on the main (index) page
  const registerButtons = document.querySelectorAll("#registerBtn, #registerBtn2");

  registerButtons.forEach((button) => {
    button.addEventListener("click", () => {
      // Navigate to the register page
      window.location.href = "register.html";
    });
  });

  // Handle registration form submission (on register.html)
  const form = document.querySelector("#paymentForm");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      alert("✅ Payment Successful! You are registered for the webinar.");
      // Redirect back to the home page
      window.location.href = "index.html";
    });
  }
});
