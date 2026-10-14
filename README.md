# Midterm-Web-Dev

Documentation for NovelLight

The website is about...

A simple novel reading website called NovelLight using HTML, CSS, and JS. The goal is to make a simple site showcasing what I have learned in midterm lectures. The website features a clean place to read novels, check your profile, and read messages.

Login credentials:
username: gwapo
password: 123

The folder was organized by:
index.html is in the main folder as the home page.
pages folder contains login.html, signup.html, feed.html (used as the Main Feed and Library page), profile.html, inbox.html, and about.html

src/css/style.css contains the basic CSS styling and flexbox layout.
src/js/main.js has the simple JavaScript functions for click buttons and page navigation.

assets/img folder has the site images likenovel cover pictures and profile picture.

Functions for each page:

index.html: The home page with a welcome box and a login box on the right side.
login.html: Lets the user log in with gwaspo and 1233 and goes to the library page.
signup.html: Has input boxes for creating a new username and password and goes to login.html.
feed.html (Library): Displays 3 light novels in a row using flexbox with a Read Novel button on each box.
profile.html: Shows the user profile picture, username, and bookmarked novels.
inbox.html: Shows 2 messages (one from a classmate and one from Truck-kun) with reply input boxes.
about.html: Explains what the website is for.

CSS and JS used:
For CSS, I used display:flex, flex-direction:column, justify-content:center, justify-content:space-between, and align-items:center inside #top_section, #middle_section, #bottom_section, #row, and #box1, #box2, #box3 just like in our flexbox lecture lesson.

For JavaScript, I used document.getElementById().value to get the input text, if else statements to check the username and password, alert() to show pop up messages, console.log() to print in the console, and document.location.href to move to another page when clicking buttons or clicking the NovelLight header.
