(function () {
	var room = document.getElementById('room'),
		stage = document.getElementById('stage'),
		btn = document.getElementById('screenBtn'),
		scr = document.getElementById('screen'),
		site = document.getElementById('site'),
		crt = document.getElementById('crt'),
		exit = document.getElementById('exit'),
		busy = false,
		reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

	function open() {
		if (busy || site.classList.contains('on')) return;

		busy = true;
		room.classList.add('zooming');

		if (reduce) {
			show();
			return;
		}

		var s = scr.getBoundingClientRect(),
			st = stage.getBoundingClientRect();

		var cx = s.left + s.width / 2 - st.left,
			cy = s.top + s.height / 2 - st.top;

		var k = Math.max(innerWidth / s.width, innerHeight / s.height) * 1.08;

		stage.style.transformOrigin = cx + 'px ' + cy + 'px';

		var dx = innerWidth / 2 - (s.left + s.width / 2),
			dy = innerHeight / 2 - (s.top + s.height / 2);

		stage.animate(
			[
				{
					transform: 'translate(0,0) scale(1)'
				},
				{
					transform: 'translate(' + dx + 'px,' + dy + 'px) scale(' + k + ')'
				}
			],
			{
				duration: 1300,
				easing: 'cubic-bezier(.7,0,.2,1)',
				fill: 'forwards'
			}
		).onfinish = function () {
			busy = false;
		};

		show();
	}

	function show() {
		site.classList.add('on');
		crt.classList.add('on');
		site.removeAttribute('aria-hidden');

		site.scrollTop = 0;

		setTimeout(function () {
			exit.focus({ preventScroll: true });
			busy = false;
		}, reduce ? 250 : 1300);
	}

	function close() {
		if (!site.classList.contains('on')) return;

		site.classList.remove('on');
		crt.classList.remove('on');
		site.setAttribute('aria-hidden', 'true');

		stage.getAnimations().forEach(function (a) {
			a.cancel();
		});

		room.classList.remove('zooming');

		busy = false;
		btn.focus({ preventScroll: true });
	}

	btn.addEventListener('pointerdown', open);

	btn.addEventListener('keydown', function (e) {
		if (e.key === 'Enter' || e.key === ' ') {
			e.preventDefault();
			open();
		}
	});

	exit.addEventListener('click', close);

	addEventListener('keydown', function (e) {
		if (e.key === 'Escape') {
			close();
		}
	});
})();