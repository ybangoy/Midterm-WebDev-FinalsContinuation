const user = 'gwapo';
const pass = '123'


const clickButton = (a,b) =>{
	console.log(a)

	if(a==user && b==pass){
		alert('login successs');
		document.location.href = 'pages/feed.html';
	}else{
		alert('wrong username or password');
	}
}


const loginButton = (a,b) =>{
	console.log(a)

	if(a==user && b==pass){
		alert('login successs');
		document.location.href = 'feed.html';
	}else{
		alert('wrong username or password');
	}
}


const signupButton = (a,b) =>{
	console.log(a)
	alert('signup successs');
	document.location.href = 'login.html';
}


const readButton = () =>{
	console.log('reading novel')
	alert('loading chapter 1...');
}


const replyButton = (a) =>{
	console.log(a)
	alert('reply sent: ' + a);
}


const goHome = () =>{
	document.location.href = '../index.html';
}

const postButton = (a) =>{
	console.log(a)
	alert('new post shared: ' + a);
}


const likeButton = () =>{
	console.log('liked')
	alert('you liked this post!');
}
