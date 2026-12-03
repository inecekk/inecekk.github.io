var posts=["2026/12/03/hello-world/","2024/11/30/shenme-dou-meiyou/"];function toRandomPost(){
    pjax.loadUrl('/'+posts[Math.floor(Math.random() * posts.length)]);
  };