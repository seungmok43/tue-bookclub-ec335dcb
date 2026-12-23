/* Seasonal look (Christmas), on from 2026-12-23 to 2027-01-06 (Asia/Seoul); test with ?today=YYYY-MM-DD.
   Adds class "xmas" to <html>; every seasonal rule lives in season.css under .xmas. To remove: delete
   season.js, season.css and the two lines between <!-- season:start --> and <!-- season:end --> in each page. */
(function () {
  var q = /[?&]today=(\d{4}-\d{2}-\d{2})/.exec(location.search);
  var t = q ? q[1] : new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Seoul' });
  if (t >= '2026-12-23' && t <= '2027-01-06') document.documentElement.classList.add('xmas');
})();
