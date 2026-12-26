// Filter the post list by title, summary, tags and keywords
(function() {
  const search = document.getElementById('blog-search');
  const empty = document.getElementById('blog-empty');
  const posts = document.querySelectorAll('.post');

  function filter() {
    const words = search.value.toLowerCase().split(/\s+/).filter(Boolean);
    let shown = 0;
    posts.forEach(function(post) {
      const text = (post.textContent + ' ' + post.dataset.keywords).toLowerCase();
      post.hidden = !words.every(function(word) {
        return text.includes(word);
      });
      if (!post.hidden) shown++;
    });
    empty.hidden = shown > 0;
  }

  search.addEventListener('input', filter);
  filter();
})();
