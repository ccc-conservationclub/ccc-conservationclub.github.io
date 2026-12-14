/* Conservation Club additions: photo lightbox and card filters. */
(function () {

	// ---------- Lightbox ----------
	// Any link inside a .gallery opens in the lightbox.
	// The caption comes from the image's alt text.
	var links = Array.prototype.slice.call(document.querySelectorAll('.gallery a'));
	if (links.length) {
		var box = document.createElement('div');
		box.id = 'lightbox';
		box.innerHTML =
			'<button class="lb-btn lb-close" aria-label="Close">&times;</button>' +
			'<button class="lb-btn lb-prev" aria-label="Previous">&#8249;</button>' +
			'<img alt="" />' +
			'<div class="caption"></div>' +
			'<button class="lb-btn lb-next" aria-label="Next">&#8250;</button>';
		document.body.appendChild(box);

		var img = box.querySelector('img'),
			cap = box.querySelector('.caption'),
			current = 0;

		function visible() {
			return links.filter(function (a) { return a.offsetParent !== null; });
		}

		function show(i) {
			var list = visible();
			if (!list.length) return;
			current = (i + list.length) % list.length;
			var a = list[current], thumb = a.querySelector('img');
			img.src = a.getAttribute('href');
			cap.textContent = thumb ? thumb.getAttribute('alt') : '';
			box.classList.add('open');
		}

		function close() { box.classList.remove('open'); img.src = ''; }

		links.forEach(function (a) {
			a.addEventListener('click', function (e) {
				e.preventDefault();
				show(visible().indexOf(a));
			});
		});

		box.querySelector('.lb-close').addEventListener('click', close);
		box.querySelector('.lb-prev').addEventListener('click', function (e) { e.stopPropagation(); show(current - 1); });
		box.querySelector('.lb-next').addEventListener('click', function (e) { e.stopPropagation(); show(current + 1); });
		box.addEventListener('click', function (e) { if (e.target === box) close(); });
		document.addEventListener('keydown', function (e) {
			if (!box.classList.contains('open')) return;
			if (e.key === 'Escape') close();
			if (e.key === 'ArrowLeft') show(current - 1);
			if (e.key === 'ArrowRight') show(current + 1);
		});
	}

	// ---------- Filters ----------
	// <div class="filters" data-target="#id"> with buttons that have data-filter="tag".
	// Items inside the target need data-tags="tag1 tag2".
	document.querySelectorAll('.filters').forEach(function (bar) {
		var target = document.querySelector(bar.getAttribute('data-target'));
		if (!target) return;
		var items = target.querySelectorAll('[data-tags]');
		bar.querySelectorAll('button').forEach(function (btn) {
			btn.addEventListener('click', function () {
				bar.querySelectorAll('button').forEach(function (b) { b.classList.remove('active'); });
				btn.classList.add('active');
				var f = btn.getAttribute('data-filter');
				items.forEach(function (it) {
					var tags = (it.getAttribute('data-tags') || '').split(/\s+/);
					it.style.display = (f === 'all' || tags.indexOf(f) !== -1) ? '' : 'none';
				});
			});
		});
	});

	// ---------- Highlight the current page in the nav ----------
	var here = location.pathname.split('/').pop() || 'index.html';
	document.querySelectorAll('#nav a').forEach(function (a) {
		if (a.getAttribute('href') === here) a.parentNode.classList.add('current');
	});

})();
