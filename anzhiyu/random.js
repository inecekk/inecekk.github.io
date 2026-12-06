var posts=["2026/12/03/hello-world/","2020/06/17/shenme-dou-meiyou/"];function toRandomPost(){
    pjax.loadUrl('/'+posts[Math.floor(Math.random() * posts.length)]);
  };