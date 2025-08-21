let Name = document.getElementById("Name");
let showName = document.getElementById("showName");

Name.addEventListener("input", function(){
    showName.textContent = Name.value;
});
    showName.textContent = Name.value || "John Doe";

// display username

let UserName = document.getElementById("UserName");
let showUserName = document.getElementById("showUserName");

UserName.addEventListener("input",function(){
    showUserName.textContent = UserName.value;
});
    showUserName.textContent = UserName.value || "Johndoe";

// display theme

let theme = document.getElementById("theme");
let showTheme = document.getElementById("showTheme");

theme.addEventListener("input",function(){
    if(theme.value == "Light"){
        showTheme.style.backgroundColor = "white";
        showTheme.style.color = "black";
    }
    else if(theme.value == "Dark"){
         showTheme.style.backgroundColor = "black";
        showTheme.style.color = "white";
    }
});

// display avatar

let Avatar = document.getElementById("Avatar");
let showAvatar = document.getElementById("showAvatar");

Avatar.onchange = function(){
    showAvatar.src = URL.createObjectURL(Avatar.files[0]);
};

let TweetImg = document.getElementById("TweetImg");
let ShowImgPost = document.getElementById("ShowImgPost");
let ShowImgSecondPost = document.getElementById("ShowImgPost");
let ShowImgThirdPost = document.getElementById("ShowImgPost");
let ShowImgFourthPost = document.getElementById("ShowImgPost");


TweetImg.onchange = function(){
    if(TweetImg.files[0]){
    ShowImgPost.src = URL.createObjectURL(TweetImg.files[0]);
    }
    if(TweetImg.files[1]){
    ShowImgSecondPost.src = URL.createObjectURL(TweetImg.files[1]);
    }
    if(TweetImg.files[2]){
    ShowImgThirdPost.src = URL.createObjectURL(TweetImg.files[2]);

    }
    if(TweetImg.files[3]){
    ShowImgFourthPost.src = URL.createObjectURL(TweetImg.files[3]);
    }



}

//display Tweet text

let TweetText = document.getElementById("TweetText");
let showTweetText = document.getElementById("showTweetText");

TweetText.addEventListener("input",function(){
    showTweetText.textContent = TweetText.value;
});

// display ShowReplayCount

let ShowReplayCount = document.getElementById("ShowReplayCount");
let ReplayCount = document.getElementById("ReplayCount");

ReplayCount.addEventListener("input",function(){
    let value = ReplayCount.value;
    ShowReplayCount.textContent = like(value);
});

function like(Count){
    if(Count > 1000000000){
        return (Count /1000).toFixed(1).replace(/\.0$/,'') + "B";
    }
    if(Count > 100000){
        return Count /1000 + "M";
    }
    if(Count > 1000){
        return Count /1000 + "K";
    }
    return Count;
}

let RetweetCount = document.getElementById("RetweetCount");
let ShowRetweetCount = document.getElementById("ShowRetweetCount");

RetweetCount.addEventListener("input",function(){
    let value = RetweetCount.value;
    ShowRetweetCount.textContent = like(value);
});

let ShowHeartCount = document.getElementById("ShowHeartCount");
let LikeCount = document.getElementById("LikeCount");

LikeCount.addEventListener("input",function(){
    let value = LikeCount.value;
    ShowHeartCount.textContent = like(value);
});

let ViewCount = document.getElementById("ViewCount");
let ShowChartCount = document.getElementById("ShowChartCount");

 ViewCount.addEventListener("input",function(){
    let value = ViewCount.value;
    ShowChartCount.textContent = like(value);
 })





