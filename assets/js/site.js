/* Overview page: point the repo links at the project's GitHub repository. */
(function () {
  var repo = 'https://github.com/iftekharahmed7/gramseba';
  document.addEventListener('DOMContentLoaded', function () {
    var link = document.getElementById('repoLink');
    var res = document.getElementById('repoResearch');
    if (link) link.href = repo;
    if (res) res.href = repo + '/blob/main/docs/research.md';
  });
})();
