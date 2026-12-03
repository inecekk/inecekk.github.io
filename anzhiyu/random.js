var posts=["2024/11/30/shenme-dou-meiyou/","2026/12/03/hello-world/"];function toRandomPost(){
    pjax.loadUrl('/'+posts[Math.floor(Math.random() * posts.length)]);
  };