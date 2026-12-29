// ============================================================
// YOUR POSTS: add new ones at the TOP of this list.
// The home page shows the first 3. The Writing page shows all.
// Copy one { ... }, block, paste it at the top, and edit it.
// ============================================================
var POSTS = [
  {
    title: "[Your first Substack post title]",
    date: "[Jan 2027]",
    url: "https://YOURNAME.substack.com",
    blurb: "[One line on what the post is about.]"
  },
  {
    title: "AI drug discovery, charted",
    date: "2026",
    url: "https://drewsinegra.github.io/techbio-charts/",
    blurb: "Interactive charts of 17 AI-bio companies by funding, stage, and how far their pipelines have actually gotten."
  },
];

// ---- you don't need to edit below this line ----
document.querySelectorAll('.post-list').forEach(function (list) {
  var limit = parseInt(list.getAttribute('data-limit') || POSTS.length, 10);
  POSTS.slice(0, limit).forEach(function (p) {
    var li = document.createElement('li');
    li.innerHTML = '<a href="' + p.url + '"><span class="post-date">' + p.date + '</span>' +
      '<span class="post-title">' + p.title + '</span>' +
      '<span class="post-blurb">' + p.blurb + '</span></a>';
    list.appendChild(li);
  });
});
