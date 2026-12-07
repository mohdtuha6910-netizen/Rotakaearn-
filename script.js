
document.addEventListener("DOMContentLoaded", function () {

  const jobs = document.querySelectorAll(".job");

  jobs.forEach(function (job) {

    const button = document.createElement("button");

    button.textContent = "View Demo Task";
    button.className = "button";

    button.style.marginTop = "15px";
    button.style.border = "none";
    button.style.cursor = "pointer";

    button.addEventListener("click", function () {

      alert(
        "Welcome to Rotakaearn!\n\n" +
        "This is a demonstration task.\n" +
        "Real jobs and payments are not available yet."
      );

    });

    job.appendChild(button);

  });

  console.log("Rotakaearn website loaded successfully!");

});
