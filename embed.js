/* One course, one embedded site. `blocked` marks sites that refuse iframes. */
const KURSE = {
  duck: { title: 'Duck Math', site: 'https://playhop.com/', blocked: true },
  lion: { title: 'Lion Geometry', site: 'https://freewebgames.io/' },
  fox: { title: 'Fox Science', site: 'https://d11jzht7mj96rr.cloudfront.net/' },
  wolf: { title: 'Wolf Algebra', site: 'https://ptaii-cmra7vlq.manus.game/' }
};

const key = new URLSearchParams(window.location.search).get('kurs');
const course = KURSE[key];

if (!course) {
  window.location.replace('index.html#kurse');
} else {
  document.title = `${course.title} — ROCKET UNBLOCKED`;
  document.querySelector('#embed-title').textContent = course.title;
  document.querySelector('#embed-open').href = course.site;

  if (course.blocked) {
    document.querySelector('#embed-frame').remove();
    document.querySelector('#embed-fallback-title').textContent = `${course.title} lässt sich nicht einbetten.`;
    document.querySelector('#embed-fallback-link').href = course.site;
    document.querySelector('#embed-fallback').hidden = false;
  } else {
    const frame = document.querySelector('#embed-frame');
    frame.src = course.site;
    frame.title = course.title;
  }
}
