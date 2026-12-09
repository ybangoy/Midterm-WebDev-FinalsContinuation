const API_URL = "http://127.0.0.1:8000";

const checkLogin = () => {
	if (!localStorage.getItem("username")) {
		alert("Please login first");
		document.location.href = "login.html";
		return false;
	}
	return true;
};

const loginButton = async (a, b) => {
	const postData = {
		username: a,
		password: b,
	};

	try {
		const response = await axios.post(API_URL + "/Login", postData);
		console.log(response.data);

		if (response.data.status == "success") {
			localStorage.setItem("username", response.data.username);
			localStorage.setItem("role", response.data.role);
			alert("login success");
			document.location.href = "feed.html";
		} else {
			alert("wrong username or password");
		}
	} catch (error) {
		console.error("Error:", error);
	}
};

const signupButton = async (a, b, c) => {
	if (!a || !b) {
		alert("Please enter a username and password");
		return;
	}
	if (b !== c) {
		alert("Passwords do not match");
		return;
	}

	const postData = {
		username: a,
		password: b,
	};

	try {
		const response = await axios.post(API_URL + "/Register", postData);
		console.log(response.data);

		if (response.data.status == "success") {
			localStorage.setItem("username", response.data.username);
			localStorage.setItem("role", response.data.role);
			alert("signup success");
			document.location.href = "feed.html";
		} else {
			alert("username already exists");
		}
	} catch (error) {
		console.error("Error:", error);
	}
};

const logoutButton = () => {
	localStorage.clear();
	document.location.href = "../index.html";
};

const goHome = () => {
	document.location.href = "../index.html";
};

const goLogo = () => {
	if (localStorage.getItem("username")) {
		document.location.href = "feed.html";
	} else {
		document.location.href = "../index.html";
	}
};

const updateAboutNav = () => {
	const navLinks = document.getElementById("nav_links");
	if (navLinks && localStorage.getItem("username")) {
		navLinks.innerHTML =
			'<a href="feed.html">Main Feed</a>' +
			'<a href="inbox.html">Inbox</a>' +
			'<a href="profile.html">Profile</a>' +
			'<a href="about.html">About</a>' +
			'<a href="#" onclick="logoutButton()">Logout</a>';
	}
};

const readButton = () => {
	console.log("reading novel");
	alert("loading chapter 1...");
};

const loadFeed = async () => {
	if (!checkLogin()) return;

	const username = localStorage.getItem("username");
	const role = localStorage.getItem("role");

	const adminBox = document.getElementById("admin_novel_box");
	if (adminBox && role == "admin") {
		adminBox.style.display = "flex";
	}

	try {
		const postsResponse = await axios.get(API_URL + "/Posts");
		const posts = postsResponse.data;
		document.getElementById("posts_list").innerHTML = "";

		for (const post of posts) {
			let deleteBtn = "";
			if (post.author == username || role == "admin") {
				deleteBtn = '<button type="button" onclick="deletePost(' + post.id + ')">Delete Post</button>';
			}

			document.getElementById("posts_list").innerHTML +=
				'<div id="box2">' +
				"<h3>Posted by: @" + post.author + "</h3>" +
				"<p>" + post.content + "</p>" +
				"<p>Likes: " + post.likes + "</p>" +
				'<button type="button" onclick="likeButton(' + post.id + ')">Like Post</button> ' +
				deleteBtn +
				"</div>";
		}

		const novelsResponse = await axios.get(API_URL + "/Novels");
		const novels = novelsResponse.data;
		document.getElementById("row").innerHTML = "";

		for (const novel of novels) {
			document.getElementById("row").innerHTML +=
				'<div id="box1">' +
				'<img src="' + novel.image + '">' +
				"<h3>" + novel.title + "</h3>" +
				"<p>Chapters: " + novel.chapters + "</p>" +
				"<p>" + novel.description + "</p>" +
				'<button type="button" onclick="readButton()">Read Novel</button>' +
				"</div>";
		}
	} catch (error) {
		console.error("Error:", error);
	}
};

const postButton = async (a) => {
	if (!checkLogin()) return;
	if (!a) {
		alert("Please write something first");
		return;
	}

	const postData = {
		author: localStorage.getItem("username"),
		content: a,
	};

	try {
		const response = await axios.post(API_URL + "/Post", postData);
		if (response.data.status == "success") {
			document.getElementById("post_text").value = "";
			loadFeed();
		} else {
			alert("Failed to post");
		}
	} catch (error) {
		console.error("Error:", error);
	}
};

const likeButton = async (id) => {
	if (!checkLogin()) return;

	try {
		await axios.post(API_URL + "/Post/" + id + "/like");
		loadFeed();
	} catch (error) {
		console.error("Error:", error);
	}
};

const deletePost = async (id) => {
	if (!checkLogin()) return;

	const username = localStorage.getItem("username");
	try {
		const response = await axios.delete(API_URL + "/Post/" + id + "?username=" + username);
		if (response.data.status == "success") {
			loadFeed();
		} else {
			alert("Not authorized to delete this post");
		}
	} catch (error) {
		console.error("Error:", error);
	}
};

const addNovelButton = async (title, chapters, desc) => {
	if (!checkLogin()) return;

	const username = localStorage.getItem("username");
	const postData = {
		title: title,
		chapters: chapters,
		description: desc,
		image: "../assets/img/novel1.png",
	};

	try {
		const response = await axios.post(API_URL + "/Novel?username=" + username, postData);
		if (response.data.status == "success") {
			document.getElementById("novel_title").value = "";
			document.getElementById("novel_chapters").value = "";
			document.getElementById("novel_desc").value = "";
			loadFeed();
		} else {
			alert("Only admins can add novels");
		}
	} catch (error) {
		console.error("Error:", error);
	}
};

const loadProfile = () => {
	if (!checkLogin()) return;

	document.getElementById("profile_username").textContent = "User: " + localStorage.getItem("username");
	document.getElementById("profile_role").textContent = "Role: " + localStorage.getItem("role");
};

const loadInbox = async () => {
	if (!checkLogin()) return;

	try {
		const response = await axios.get(API_URL + "/Messages");
		const messages = response.data;
		document.getElementById("messages_list").innerHTML = "";

		for (const msg of messages) {
			let replyHtml = "";
			if (msg.reply) {
				replyHtml = "<p>Reply: " + msg.reply + "</p>";
			}

			document.getElementById("messages_list").innerHTML +=
				'<div id="box2">' +
				"<h3>From: " + msg.sender + "</h3>" +
				"<p>" + msg.content + "</p>" +
				replyHtml +
				"reply" +
				'<input id="msg_' + msg.id + '" type="text">' +
				'<button type="button" onclick="replyButton(' + msg.id + ')">Send</button>' +
				"</div>";
		}
	} catch (error) {
		console.error("Error:", error);
	}
};

const replyButton = async (id) => {
	if (!checkLogin()) return;

	const username = localStorage.getItem("username");
	const replyText = document.getElementById("msg_" + id).value;
	if (!replyText) {
		alert("Please write a reply first");
		return;
	}

	try {
		const response = await axios.post(
			API_URL + "/Message/" + id + "/reply?username=" + username + "&reply=" + encodeURIComponent(replyText)
		);
		if (response.data.status == "success") {
			alert("reply sent: " + replyText);
			loadInbox();
		} else {
			alert("Not authorized");
		}
	} catch (error) {
		console.error("Error:", error);
	}
};
