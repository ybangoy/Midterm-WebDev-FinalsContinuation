# NovelLight Midterm-Web-Dev (Initial)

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
login.html: Lets the user log in with gwaspo and 1233 and goes to the Main Feed page.
signup.html: Has input boxes for creating a new username and password and goes to login.html.
feed.html (Feed): Displays 3 light novels in a row using flexbox with a Read Novel button on each box.
profile.html: Shows the user profile picture, username, and bookmarked novels.
inbox.html: Shows 2 messages (one from a classmate and one from Truck-kun) with reply input boxes.
about.html: Explains what the website is for.

CSS and JS used:
For CSS, I used display:flex, flex-direction:column, justify-content:center, justify-content:space-between, and align-items:center inside #top_section, #middle_section, #bottom_section, #row, and #box1, #box2, #box3 just like in our flexbox lecture lesson.

For JavaScript, I used document.getElementById().value to get the input text, if else statements to check the username and password, alert() to show pop up messages, console.log() to print in the console, and document.location.href to move to another page when clicking buttons or clicking the NovelLight header.


---

# Finals Continuation Backend Support

Instruction: Continue Midterm Project (front end social media app)

Requirements:
1. use fastapi
2. authorization
3. authentication
4. documentation

# FINALS (NEW) - Documentation

# Navigation Patch Changes

So...
- Home (index.html): Removed the repeated login form and centered only the welcome message, so logging in now happens only on pages/login.html.
- Signup (pages/signup.html): Kept the signup flow simple with password confirmation, and once submitted it logs the user in and redirects directly to pages/feed.html. and not just keep you on the same page.
- About (pages/about.html): Fixed the navigation so visitors who are not logged in only see Home | Login | Signup | About and cannot jump directly into the feed. Logged-in users see Main Feed | Inbox | Profile | About | Logout.
- Protected Pages (feed.html, inbox.html, profile.html): Added a login check so unauthenticated users are redirected to pages/login.html, and Logout clears the saved session and returns to index.html.

## Files
- database.py - creates the SQLite connection (`database.db`) and tables
- models.py - SQLModel tables (`User`, `Post`, `Novel`, `Message`)
- app.py - inserts initial users, posts, novels, and inbox messages
- main.py - FastAPI app with CORS, routes, SHA-256 authentication, and role/owner authorization
- index.html, pages/ - frontend pages connected with Axios (`src/js/main.js`)

## How to Run

1. Install packages if needed: (In powershell/terminal)
- pip install fastapi uvicorn sqlmodel
   
 ## Ignore me - Seed the starter database inside `Finals\NovelLight`: python app.py
 
2. Start the FastAPI server (IMPORTANT!!)
- uvicorn main:app --reload
  
3. Open index.html in your browser.

## Demo Accounts

- Admin: username `gwapo`, password `123` (can add featured novels and delete any post)
- User: username `rodel`, password `123` (can post, like, reply, and delete own posts)

## Security and Authorization

- Authentication: Passwords are hashed using `hashlib.sha256` before saving in `database.db` and checked on `/Login`.
- Authorization:
  - Feed, Inbox, and Profile redirect to `login.html` if not logged in.
  - Only registered users can create posts or send inbox replies.
  - Only the post author or an `admin` can delete a post (`DELETE /Post/{id}`).
  - Only an `admin` user can add a featured novel (`POST /Novel`).

