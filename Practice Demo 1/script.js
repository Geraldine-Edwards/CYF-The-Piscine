window.onload = function() {
  const calendlyElement = document.getElementById("calendly");
  document.getElementById("bookBtn").addEventListener("click", showCalendar);
  document.getElementById("closeBtn").addEventListener("click", hideCalendar);

  function showCalendar() {
    calendlyElement.innerHTML = "";
    calendlyElement.style.display = "block";
    Calendly.initInlineWidget({
      url: "https://calendly.com/geraldine-edwards25/30min",
      parentElement: calendlyElement,
    });
  }

  function hideCalendar() {
    calendlyElement.style.display = "none";
  }
};
