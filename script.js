function showError(fieldId, message) {
var field = document.getElementById(fieldId);
var errorBox = document.getElementById(fieldId + &quot;-error&quot;);

errorBox.textContent = message;

if (message === &quot;&quot;) {
field.classList.remove(&quot;invalid&quot;);
} else {
field.classList.add(&quot;invalid&quot;);
}
}

function checkRequired(fieldId, fieldName) {
var value = document.getElementById(fieldId).value.trim();

if (value === &quot;&quot;) {
showError(fieldId, fieldName + &quot; is required.&quot;);
return false;
}
showError(fieldId, &quot;&quot;);
return true;
}

function checkEmail(fieldId) {
var value = document.getElementById(fieldId).value.trim();

if (value === &quot;&quot;) {
showError(fieldId, &quot;Email address is required.&quot;);
return false;
}
if (!value.includes(&quot;@&quot;) || !value.includes(&quot;.&quot;)) {
showError(fieldId, &quot;Enter a valid email address, like name@example.com.&quot;);
return false;
}
showError(fieldId, &quot;&quot;);
return true;
}

function watchField(fieldId, checkFunction) {
var field = document.getElementById(fieldId);

field.addEventListener(&quot;blur&quot;, checkFunction);
field.addEventListener(&quot;input&quot;, function () {
if (field.classList.contains(&quot;invalid&quot;)) {
checkFunction();
}
});
}

var watchlistForm = document.getElementById(&quot;watchlist-form&quot;);

if (watchlistForm) {
var savedMovies = [];

var watchlist = document.getElementById(&quot;watchlist&quot;);
var emptyMessage = document.getElementById(&quot;watchlist-empty&quot;);
var clearButton = document.getElementById(&quot;clear-watchlist&quot;);
var watchlistSuccess = watchlistForm.querySelector(&quot;.success-message&quot;);

function showWatchlist() {
watchlist.innerHTML = &quot;&quot;;

for (var i = 0; i &lt; savedMovies.length; i++) {
var newItem = document.createElement(&quot;li&quot;);
newItem.textContent = savedMovies[i];
watchlist.appendChild(newItem);
}

emptyMessage.hidden = savedMovies.length &gt; 0;
if (clearButton) {
clearButton.hidden = savedMovies.length === 0;
}
}

function saveWatchlist() {
localStorage.setItem(&quot;watchlist&quot;, JSON.stringify(savedMovies));
}

var saved = localStorage.getItem(&quot;watchlist&quot;);
if (saved) {
savedMovies = JSON.parse(saved);

}
showWatchlist();

watchField(&quot;movie-title&quot;, function () {
checkRequired(&quot;movie-title&quot;, &quot;Movie title&quot;);
});
watchField(&quot;movie-genre&quot;, function () {
checkRequired(&quot;movie-genre&quot;, &quot;Genre&quot;);
});

watchlistForm.addEventListener(&quot;submit&quot;, function (event) {
event.preventDefault();

var titleOk = checkRequired(&quot;movie-title&quot;, &quot;Movie title&quot;);
var genreOk = checkRequired(&quot;movie-genre&quot;, &quot;Genre&quot;);

if (titleOk &amp;&amp; genreOk) {
var title = document.getElementById(&quot;movie-title&quot;).value.trim();
var genre = document.getElementById(&quot;movie-genre&quot;).value;

savedMovies.push(title + &quot; (&quot; + genre + &quot;)&quot;);
saveWatchlist();
showWatchlist();

watchlistSuccess.textContent = title + &quot; was added to your watchlist.&quot;;
watchlistForm.reset();
} else {

watchlistSuccess.textContent = &quot;&quot;;
}
});

if (clearButton) {
clearButton.addEventListener(&quot;click&quot;, function () {
savedMovies = [];
saveWatchlist();
showWatchlist();
watchlistSuccess.textContent = &quot;Your watchlist was cleared.&quot;;
});
}
}

var signupForm = document.getElementById(&quot;signup-form&quot;);

if (signupForm) {
function checkUsername() {
var value = document.getElementById(&quot;username&quot;).value.trim();

if (value === &quot;&quot;) {
showError(&quot;username&quot;, &quot;Username is required.&quot;);
return false;
}
if (value.length &lt; 3 || value.length &gt; 20 || value.includes(&quot; &quot;)) {
showError(&quot;username&quot;, &quot;Username must be 3 to 20 characters, with no spaces.&quot;);
return false;

}
showError(&quot;username&quot;, &quot;&quot;);
return true;
}

watchField(&quot;full-name&quot;, function () {
checkRequired(&quot;full-name&quot;, &quot;Full name&quot;);
});
watchField(&quot;email&quot;, function () {
checkEmail(&quot;email&quot;);
});
watchField(&quot;username&quot;, checkUsername);
watchField(&quot;favorite-genre&quot;, function () {
checkRequired(&quot;favorite-genre&quot;, &quot;Favorite movie genre&quot;);
});

signupForm.addEventListener(&quot;submit&quot;, function (event) {
event.preventDefault();

var nameOk = checkRequired(&quot;full-name&quot;, &quot;Full name&quot;);
var emailOk = checkEmail(&quot;email&quot;);
var usernameOk = checkUsername();
var genreOk = checkRequired(&quot;favorite-genre&quot;, &quot;Favorite movie genre&quot;);
var successBox = signupForm.querySelector(&quot;.success-message&quot;);

if (nameOk &amp;&amp; emailOk &amp;&amp; usernameOk &amp;&amp; genreOk) {
successBox.textContent = &quot;Thanks for signing up! Your profile has been created.&quot;;

signupForm.reset();
} else {
successBox.textContent = &quot;&quot;;
}
});
}

var contactForm = document.getElementById(&quot;contact-form&quot;);

if (contactForm) {
function checkMessage() {
var value = document.getElementById(&quot;message&quot;).value.trim();

if (value.length &lt; 10) {
showError(&quot;message&quot;, &quot;Message must be at least 10 characters.&quot;);
return false;
}
showError(&quot;message&quot;, &quot;&quot;);
return true;
}

watchField(&quot;contact-name&quot;, function () {
checkRequired(&quot;contact-name&quot;, &quot;Your name&quot;);
});
watchField(&quot;contact-email&quot;, function () {
checkEmail(&quot;contact-email&quot;);
});

watchField(&quot;topic&quot;, function () {
checkRequired(&quot;topic&quot;, &quot;Topic&quot;);
});
watchField(&quot;message&quot;, checkMessage);

contactForm.addEventListener(&quot;submit&quot;, function (event) {
event.preventDefault();

var nameOk = checkRequired(&quot;contact-name&quot;, &quot;Your name&quot;);
var emailOk = checkEmail(&quot;contact-email&quot;);
var topicOk = checkRequired(&quot;topic&quot;, &quot;Topic&quot;);
var messageOk = checkMessage();
var successBox = contactForm.querySelector(&quot;.success-message&quot;);

if (nameOk &amp;&amp; emailOk &amp;&amp; topicOk &amp;&amp; messageOk) {
successBox.textContent = &quot;Thanks for your message! I will get back to you soon.&quot;;
contactForm.reset();
} else {
successBox.textContent = &quot;&quot;;
}
});
}
