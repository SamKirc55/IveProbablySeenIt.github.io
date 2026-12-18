function showError(fieldId, message) {
  var field = document.getElementById(fieldId);
  var errorBox = document.getElementById(fieldId + "-error");

  errorBox.textContent = message;

  if (message === "") {
    field.classList.remove("invalid");
  } else {
    field.classList.add("invalid");
  }
}

function checkRequired(fieldId, fieldName) {
  var value = document.getElementById(fieldId).value.trim();

  if (value === "") {
    showError(fieldId, fieldName + " is required.");
    return false;
  }
  showError(fieldId, "");
  return true;
}

function checkEmail(fieldId) {
  var value = document.getElementById(fieldId).value.trim();

  if (value === "") {
    showError(fieldId, "Email address is required.");
    return false;
  }
  if (!value.includes("@") || !value.includes(".")) {
    showError(fieldId, "Enter a valid email address, like name@example.com.");
    return false;
  }
  showError(fieldId, "");
  return true;
}

function watchField(fieldId, checkFunction) {
  var field = document.getElementById(fieldId);

  field.addEventListener("blur", checkFunction);
  field.addEventListener("input", function () {
    if (field.classList.contains("invalid")) {
      checkFunction();
    }
  });
}

var watchlistForm = document.getElementById("watchlist-form");

if (watchlistForm) {
  var savedMovies = [];
  var watchlist = document.getElementById("watchlist");
  var emptyMessage = document.getElementById("watchlist-empty");
  var clearButton = document.getElementById("clear-watchlist");
  var watchlistSuccess = watchlistForm.querySelector(".success-message");

  function showWatchlist() {
    watchlist.innerHTML = "";

    for (var i = 0; i < savedMovies.length; i++) {
      var newItem = document.createElement("li");
      newItem.textContent = savedMovies[i];
      watchlist.appendChild(newItem);
    }

    emptyMessage.hidden = savedMovies.length > 0;
    if (clearButton) {
      clearButton.hidden = savedMovies.length === 0;
    }
  }

  function saveWatchlist() {
    localStorage.setItem("watchlist", JSON.stringify(savedMovies));
  }

  var saved = localStorage.getItem("watchlist");
  if (saved) {
    savedMovies = JSON.parse(saved);
  }
  showWatchlist();

  watchField("movie-title", function () {
    checkRequired("movie-title", "Movie title");
  });
  watchField("movie-genre", function () {
    checkRequired("movie-genre", "Genre");
  });

  watchlistForm.addEventListener("submit", function (event) {
    event.preventDefault();

    var titleOk = checkRequired("movie-title", "Movie title");
    var genreOk = checkRequired("movie-genre", "Genre");

    if (titleOk && genreOk) {
      var title = document.getElementById("movie-title").value.trim();
      var genre = document.getElementById("movie-genre").value;

      savedMovies.push(title + " (" + genre + ")");
      saveWatchlist();
      showWatchlist();

      watchlistSuccess.textContent = title + " was added to your watchlist.";
      watchlistForm.reset();
    } else {
      watchlistSuccess.textContent = "";
    }
  });

  if (clearButton) {
    clearButton.addEventListener("click", function () {
      savedMovies = [];
      saveWatchlist();
      showWatchlist();
      watchlistSuccess.textContent = "Your watchlist was cleared.";
    });
  }
}

var signupForm = document.getElementById("signup-form");

if (signupForm) {
  function checkUsername() {
    var value = document.getElementById("username").value.trim();

    if (value === "") {
      showError("username", "Username is required.");
      return false;
    }
    if (value.length < 3 || value.length > 20 || value.includes(" ")) {
      showError("username", "Username must be 3 to 20 characters, with no spaces.");
      return false;
    }
    showError("username", "");
    return true;
  }

  watchField("full-name", function () {
    checkRequired("full-name", "Full name");
  });
  watchField("email", function () {
    checkEmail("email");
  });
  watchField("username", checkUsername);
  watchField("favorite-genre", function () {
    checkRequired("favorite-genre", "Favorite movie genre");
  });

  signupForm.addEventListener("submit", function (event) {
    event.preventDefault();

    var nameOk = checkRequired("full-name", "Full name");
    var emailOk = checkEmail("email");
    var usernameOk = checkUsername();
    var genreOk = checkRequired("favorite-genre", "Favorite movie genre");
    var successBox = signupForm.querySelector(".success-message");

    if (nameOk && emailOk && usernameOk && genreOk) {
      successBox.textContent = "Thanks for signing up! Your profile has been created.";
      signupForm.reset();
    } else {
      successBox.textContent = "";
    }
  });
}

var contactForm = document.getElementById("contact-form");

if (contactForm) {
  function checkMessage() {
    var value = document.getElementById("message").value.trim();

    if (value.length < 10) {
      showError("message", "Message must be at least 10 characters.");
      return false;
    }
    showError("message", "");
    return true;
  }

  watchField("contact-name", function () {
    checkRequired("contact-name", "Your name");
  });
  watchField("contact-email", function () {
    checkEmail("contact-email");
  });
  watchField("topic", function () {
    checkRequired("topic", "Topic");
  });
  watchField("message", checkMessage);

  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    var nameOk = checkRequired("contact-name", "Your name");
    var emailOk = checkEmail("contact-email");
    var topicOk = checkRequired("topic", "Topic");
    var messageOk = checkMessage();
    var successBox = contactForm.querySelector(".success-message");

    if (nameOk && emailOk && topicOk && messageOk) {
      successBox.textContent = "Thanks for your message! I will get back to you soon.";
      contactForm.reset();
    } else {
      successBox.textContent = "";
    }
  });
}
