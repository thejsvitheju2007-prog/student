// ====== EDIT THESE ======
var CONFIG = {
  email: "thejsvitheju2007@gmail.com",
  linkedin: "",
  emailjsPublicKey: "frEJb4xDWHBCceIDd",
  emailjsServiceID: "service_gmail",
  emailjsTemplateID: "template_colrji8"
};
var PROJECTS = [


{
  id: "notes",
  cat: "Web App",
  title: "Student Notes Manager",
  short: "A simple application to add, save, search and delete subject-wise study notes.",
  tags: ["HTML", "CSS", "JavaScript"],
  problem: "Students find it difficult to organize and manage study notes for different subjects.",
  built: [
    "Add notes with subject and title",
    "Save notes in the browser",
    "Search notes easily",
    "Delete unwanted notes"
  ],
  outcome: "A simple and user-friendly application to manage study notes.",
  live: "https://thejsvitheju2007-prog.github.io/student/student-notes-manager/",
  code: "https://github.com/thejsvitheju2007-prog/student/tree/main/student-notes-manager"
},


  {
    id: "attendance", cat: "Web App", title: "Attendance Calculator", short: "Calculates attendance percentage and how many classes you can skip or must attend.",
    tags: ["HTML", "CSS", "JavaScript"],
    problem: "Students often guess whether they will meet the 75% attendance rule needed for exams.",
    built: ["Percentage from attended and total classes", "Classes you can still miss, or must attend in a row", "Input checks with clear error messages"],
    outcome: "Gives an exact answer instead of a guess, for any target percentage.",
    live: "attendance-calculator/index.html", code: "https://github.com/thejsvitheju2007-prog/portfolio/tree/main/attendance-calculator"
  }
  // To add more: copy a block above, add a comma, and change the text. cat can be "Web App", "Academic", etc.
];
$(function () {
  $("#year").text(new Date().getFullYear());
  $(".menu").on("click", function () { $("nav ul").toggleClass("open") });
  $("[data-linkedin]").attr("href", CONFIG.linkedin);
  $("[data-mail]").text(CONFIG.email).attr("href", "mailto:" + CONFIG.email);

  // Theme toggle
  try { var t = localStorage.getItem("theme"); if (t) document.documentElement.dataset.theme = t } catch (e) { }
  function icon() { $(".theme").text(document.documentElement.dataset.theme === "dark" ? "\u2600" : "\u263E") } icon();
  $(".theme").on("click", function () { var n = document.documentElement.dataset.theme === "dark" ? "light" : "dark"; document.documentElement.dataset.theme = n; try { localStorage.setItem("theme", n) } catch (e) { } icon() });
  // Featured projects on Home
  $("#featured").each(function () { var $f = $(this); PROJECTS.slice(0, 3).forEach(function (p) { $f.append('<a class="card proj" style="text-decoration:none" href="projects.html#' + p.id + '"><h3>' + p.title + '</h3><p>' + p.short + '</p><ul class="tags">' + p.tags.map(function (t) { return "<li>" + t + "</li>" }).join("") + '</ul><span class="more">View details</span></a>') }) });
  // Projects
  var $g = $("#projects");
  if ($g.length) {
    var cats = ["All"]; PROJECTS.forEach(function (p) { if (cats.indexOf(p.cat) < 0) cats.push(p.cat) });
    cats.forEach(function (c, i) { $("#filters").append('<button class="' + (i ? '' : 'on') + '" data-c="' + c + '">' + c + '</button>') });
    function draw(c) {
      $g.empty(); PROJECTS.forEach(function (p) {
        if (c !== "All" && p.cat !== c) return;
        $g.append('<button class="card proj" data-id="' + p.id + '"><h3>' + p.title + '</h3><p>' + p.short + '</p><ul class="tags">' + p.tags.map(function (t) { return "<li>" + t + "</li>" }).join("") + '</ul><span class="more">View details</span></button>')
      })
    }
    draw("All");
    $("#filters").on("click", "button", function () { $("#filters button").removeClass("on"); $(this).addClass("on"); draw($(this).data("c")) });
    $g.on("click", ".proj", function () {
      var p = PROJECTS.filter(function (x) { return x.id === $(this).data("id") }, this)[0];
      $("#mbody").html('<h2 id="mt">' + p.title + '</h2><ul class="tags">' + p.tags.map(function (t) { return "<li>" + t + "</li>" }).join("") + '</ul><h4>The problem</h4><p>' + p.problem + '</p><h4>What I built</h4><ul>' + p.built.map(function (b) { return "<li>" + b + "</li>" }).join("") + '</ul><h4>Outcome</h4><p>' + p.outcome + '</p><p><a class="btn" href="' + p.live + '" target="_blank" rel="noopener">Open live site</a><a class="btn alt" href="' + p.code + '" target="_blank" rel="noopener">View code</a></p>');
      $("#modal").addClass("open"); $(".x").focus()
    });
    $("#modal").on("click", function (e) { if (e.target === this || $(e.target).hasClass("x")) $(this).removeClass("open") });
    if (location.hash) { $g.find("[data-id=\"" + location.hash.slice(1) + "\"]").trigger("click") }
    $(document).on("keydown", function (e) { if (e.key === "Escape") $("#modal").removeClass("open") });
  }
 
  // Contact form -> EmailJS
  emailjs.init({
    publicKey: CONFIG.emailjsPublicKey
  });

  $("#cf").on("submit", function (e) {
    e.preventDefault();

    var $m = $("#msg").removeClass("ok err").text("Sending...");

    emailjs.sendForm(
      CONFIG.emailjsServiceID,
      CONFIG.emailjsTemplateID,
      this
    ).then(function (response) {
      console.log("EmailJS Success:", response);
      $m.addClass("ok").text("Message sent successfully!");
      $("#cf")[0].reset();

    }).catch(function (error) {
      console.log("EmailJS Error:", error);
      $m.addClass("err").text("Message could not be sent. Please try again.");
    });
  });

});
