document.addEventListener("DOMContentLoaded", function () {
    console.log("Website Loaded!");
});

// Form Validation
document.getElementById("contactForm").addEventListener("submit", function (e) {
    e.preventDefault(); // Prevent default form submission

    const form = e.target;
    const formData = new FormData(form);

    fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
    })
    .then(response => {
        if (response.ok) {
        // Show success message
        const msg = document.getElementById("successMsg");
        msg.style.display = "block";

        // Reset form fields
        form.reset();

        // Hide message after 4 seconds
        setTimeout(() => {
            msg.style.display = "none";
        }, 4000);
    } else {
        alert("Oops! Something went wrong.");
    }
    })
    .catch(error => {
        alert("Error: " + error.message);
    });
});


const topBtn = document.getElementById("topBtn");
  window.onscroll = function () {
    topBtn.style.display = (document.body.scrollTop > 200 || document.documentElement.scrollTop > 200) ? "block" : "none";
  };
  function topFunction() {
    document.body.scrollTop = 0;
    document.documentElement.scrollTop = 0;
  }

