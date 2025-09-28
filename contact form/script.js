// ✅ Initialize EmailJS with your Public Key
(function () {
  emailjs.init("T5HSyw2LH07f_Ugoy"); // Replace with your EmailJS Public Key
})();

// Handle form submission
document
  .getElementById("contact-form")
  .addEventListener("submit", function (e) {
    e.preventDefault(); // Stop page reload

    const sendBtn = document.getElementById("send-btn");
    const statusMsg = document.getElementById("status");

    // Disable button while sending
    sendBtn.disabled = true;
    sendBtn.innerText = "Sending...";

    // Send the form using EmailJS
    emailjs
      .sendForm("service_3fdjafr", "template_elg3b3g", this)
      .then(() => {
        statusMsg.innerText = "✅ Message sent successfully!";
        statusMsg.style.color = "green";
        sendBtn.disabled = false;
        sendBtn.innerText = "Send Message";

        // Clear form
        document.getElementById("contact-form").reset();
      })
      .catch((error) => {
        statusMsg.innerText = "❌ Failed to send: " + error.text;
        statusMsg.style.color = "red";
        sendBtn.disabled = false;
        sendBtn.innerText = "Send Message";
      });
  });
