$(document).ready(function () {
	const toastLinks = [
		{
			text: "Support Notepad's sustainable development — Buy me a coffee! ❤️",
			url: "https://buymeacoffee.com/amitmerchant",
			active: false
		},
		{
			text: "If Notepad is part of your daily workflow, consider supporting it.",
			url: "https://buymeacoffee.com/amitmerchant",
			active: false
		},
		{
			text: "Support the developer",
			url: "https://buymeacoffee.com/amitmerchant",
			active: false
		},
		{
			text: "I work on this app in my spare time. Buy me a coffee for your support!",
			url: "https://buymeacoffee.com/amitmerchant",
			active: false
		},
		{
			text: "If Notepad has been useful to you, buying me a coffee is a great way to support it.",
			url: "https://buymeacoffee.com/amitmerchant",
			active: false
		},
		{
			text: "This app runs without ads. If you value that, buy me a coffee.",
			url: "https://buymeacoffee.com/amitmerchant",
			active: false
		},
		{
			text: "Buy me a coffee so that I don't have to rely on ads to run this app.",
			url: "https://buymeacoffee.com/amitmerchant",
			active: false
		},
		{
			text: "🎉 Happy New Year! If this app made your year a little easier, consider buying me a coffee to show your support. ❤️",
			url: "https://buymeacoffee.com/amitmerchant",
			active: true
		},
		{
			text: "This app is intentionally kept ad-free. If you appreciate that, buy me a coffee. Thank you! ❤️",
			url: "https://buymeacoffee.com/amitmerchant",
			active: false
		},
		{
			text: "I'm an indie developer behind this app. Click here to support my work if you appreciate the effort.",
			url: "https://buymeacoffee.com/amitmerchant",
			active: false
		},
		{
			text: "Sponsor this project with as low as one coffee if it has helped you in any way.",
			url: "https://buymeacoffee.com/amitmerchant",
			active: false
		},
		{
			text: "A small independent project, built with considerable care. Your support helps me keep building.",
			url: "https://buymeacoffee.com/amitmerchant",
			active: false
		},
		{
			text: "Notepad is 100% free and open-source with no ads, accounts, or clutter. Click here for your support!",
			url: "https://buymeacoffee.com/amitmerchant",
			active: false
		},
		{
			text: "Notepad is maintained independently and intentionally has no ads, accounts, or clutter. Your support helps pay for the ongoing development and new features.",
			url: "https://buymeacoffee.com/amitmerchant",
			active: false
		},
		{
			text: "Join 100+ people supporting Notepad's development!",
			url: "https://buymeacoffee.com/amitmerchant",
			active: false
		},
		{
			text: "If you enjoy using this app, consider buying me a coffee to support it! ❤️",
			url: "https://buymeacoffee.com/amitmerchant",
			active: false
		},
		{
			text: "Support future features and keep the experience minimal.",
			url: "https://buymeacoffee.com/amitmerchant",
			active: false
		},
		{
			text: "Your support keeps this app going — leave a tip if you can! ❤️",
			url: "https://buymeacoffee.com/amitmerchant",
			active: false
		},
		{
			text: "Love the ad-free experience? Buy me a coffee to keep it that way!",
			url: "https://buymeacoffee.com/amitmerchant",
			active: false
		},
		{
			text: "I hate ads on my Notepad. If you feel the same, consider buying me a coffee! ❤️",
			url: "https://buymeacoffee.com/amitmerchant",
			active: false
		},
		{
			text: "Send anonymous feature suggestions",
			url: "https://docs.google.com/forms/d/1NuSl4FzUXRR6maOaGNfUmBdNJ-l9neBzzp_JwDm3xZI",
			active: false
		},
		{
			text: "We rely on the supporters like you to keep Notepad thriving!",
			url: "https://buymeacoffee.com/amitmerchant",
			active: false
		},
		{
			text: "Using Notepad every day? Buy me a coffee and support its upkeep.",
			url: "https://buymeacoffee.com/amitmerchant",
			active: false
		},
		{
			text: "If Notepad has become part of your workflow, a coffee helps me improve it.",
			url: "https://buymeacoffee.com/amitmerchant",
			active: false
		},
		{
			text: "Enjoying the clutter-free writing experience? Consider buying me a coffee for your support.",
			url: "https://buymeacoffee.com/amitmerchant",
			active: false
		},
		{
			text: "Support the development of this app and help me dedicate more time to improving it.",
			url: "https://buymeacoffee.com/amitmerchant",
			active: false
		},
		{
			text: "🚀 New tool → Outliner",
			url: "/outliner",
			active: false
		},
		{
			isFeature: true,
			isActive: true,
			text: "New → Mimic typewriter sound when typing. Enable it from the Preferences popup.",
			url: "#preferencesModal",
			dataTarget: "#preferencesModal",
			active: false
		}
	];

	// Function to show a random link
	function showRandomToastLink() {
		const activeLinks = toastLinks.filter(link => link.active);
		const randomIndex = Math.floor(Math.random() * activeLinks.length);
		const link = activeLinks[randomIndex];

		if (!link) {
			return;
		}

		$('#toastText').text(link.text);
		$('#toastLink').attr('href', link.url);
		$('#toastPopup').addClass('show');

		if (link.isFeature && link.isActive) {
			$('#toastLink').attr('data-target', link.dataTarget);
			$('#toastLink').attr('data-toggle', 'modal');
			$('#toastLink').removeAttr('target');
		}
	}

	// Function to close toast with animation
	function closeToastPopup() {
		const $toast = $('#toastPopup');
		$toast.addClass('hide');
		setTimeout(function () {
			$toast.removeClass('show hide');
		}, 500);
	}

	const breakReminderConfig = {
		// Show the reminder after this much active writing time.
		thresholdMs: 30 * 60 * 1000,

		// Ignore gaps longer than this so idle time does not count as writing.
		idleWindowMs: 2 * 60 * 1000,

		// Cap how much time a single input event can add to the session.
		activitySliceMs: 15000,

		// Hide the reminder for this long when the user snoozes it.
		snoozeMs: 10 * 60 * 1000,

		// Duration of the actual break countdown once started.
		breakDurationMs: 2 * 60 * 1000,

		// Keep the reminder suppressed for this long after dismissal.
		dismissCooldownMs: 30 * 60 * 1000,

		// localStorage key used to persist reminder state across reloads.
		storageKey: 'breakReminderState'
	};

	const breakReminderDefaults = {
		accumulatedMs: 0,
		lastActivityAt: 0,
		snoozedUntil: 0,
		dismissedUntil: 0
	};

	let breakReminderState = loadBreakReminderState();
	let breakReminderCountdownTimer = null;
	let breakRemindersEnabled = false;

	function loadBreakReminderState() {
		const rawState = localStorage.getItem(breakReminderConfig.storageKey);

		if (!rawState) {
			return { ...breakReminderDefaults };
		}

		try {
			return {
				...breakReminderDefaults,
				...JSON.parse(rawState)
			};
		} catch (error) {
			return { ...breakReminderDefaults };
		}
	}

	function persistBreakReminderState() {
		localStorage.setItem(breakReminderConfig.storageKey, JSON.stringify(breakReminderState));
	}

	function clearBreakReminderState() {
		breakReminderState = { ...breakReminderDefaults };
		localStorage.removeItem(breakReminderConfig.storageKey);
	}

	function closeBreakReminderPopup() {
		const $breakPopup = $('#breakReminderPopup');
		$breakPopup.addClass('hide');
		$('#breakVeil').removeClass('active');
		setTimeout(function () {
			$breakPopup.removeClass('show hide break-active');
			$('#breakReminderActions').show();
			$('#takeBreakAction').text('Take break');
			$('#snoozeBreakAction').show();
			$('#dismissBreakAction').show();
			$('#breakReminderTitle').text('Time for a 2-minute break?');
			$('#breakReminderText').text('Stand up, stretch, or look away from the screen for a minute.');
		}, 300);

		if (breakReminderCountdownTimer) {
			clearInterval(breakReminderCountdownTimer);
			breakReminderCountdownTimer = null;
		}
	}

	function resetBreakReminderSession() {
		breakReminderState.accumulatedMs = 0;
		breakReminderState.lastActivityAt = 0;
		persistBreakReminderState();
	}

	function disableBreakReminders() {
		breakRemindersEnabled = false;
		closeBreakReminderPopup();
		clearBreakReminderState();
	}

	function enableBreakReminders() {
		breakRemindersEnabled = true;
		breakReminderState = loadBreakReminderState();
	}

	function shouldBlockBreakReminder(now) {
		return now < breakReminderState.snoozedUntil || now < breakReminderState.dismissedUntil;
	}

	function showBreakReminderPopup() {
		if (!breakRemindersEnabled) {
			return;
		}

		if ($('#breakReminderPopup').hasClass('show')) {
			return;
		}

		closeToastPopup();
		const $breakPopup = $('#breakReminderPopup');
		$breakPopup.removeClass('hide break-active').addClass('show');
		$('#breakReminderActions').show();
		$('#takeBreakAction').text('Take break');
		$('#snoozeBreakAction').show();
		$('#dismissBreakAction').show();
		$('#breakReminderTitle').text('Time for a 2-minute break?');
		$('#breakReminderText').text('Stand up, stretch, or look away from the screen for a minute.');
	}

	function maybeShowBreakReminder(now = Date.now()) {
		if (!breakRemindersEnabled || document.hidden || shouldBlockBreakReminder(now)) {
			return;
		}

		if (breakReminderState.accumulatedMs >= breakReminderConfig.thresholdMs) {
			showBreakReminderPopup();
		}
	}

	function trackWritingActivity() {
		if (!breakRemindersEnabled || document.hidden) {
			return;
		}

		const now = Date.now();

		if (breakReminderState.lastActivityAt) {
			const delta = now - breakReminderState.lastActivityAt;

			if (delta <= breakReminderConfig.idleWindowMs) {
				breakReminderState.accumulatedMs += Math.min(delta, breakReminderConfig.activitySliceMs);
			}
		}

		breakReminderState.lastActivityAt = now;
		persistBreakReminderState();
		maybeShowBreakReminder(now);
	}

	function formatBreakCountdown(msRemaining) {
		const totalSeconds = Math.max(0, Math.ceil(msRemaining / 1000));
		const minutes = Math.floor(totalSeconds / 60).toString().padStart(2, '0');
		const seconds = (totalSeconds % 60).toString().padStart(2, '0');

		return `${minutes}:${seconds}`;
	}

	function startBreakCountdown() {
		const breakEndsAt = Date.now() + breakReminderConfig.breakDurationMs;

		breakReminderState.snoozedUntil = breakEndsAt;
		resetBreakReminderSession();
		persistBreakReminderState();

		$('#breakReminderPopup').addClass('break-active');
		$('#breakVeil').addClass('active');
		$('#breakReminderActions').show();
		$('#breakReminderTitle').text(formatBreakCountdown(breakReminderConfig.breakDurationMs));
		$('#breakReminderText').text('Relax your eyes. Unclench your jaw. Breathe.');
		$('#takeBreakAction').text('Back to writing');
		$('#snoozeBreakAction').hide();
		$('#dismissBreakAction').hide();

		if (breakReminderCountdownTimer) {
			clearInterval(breakReminderCountdownTimer);
		}

		breakReminderCountdownTimer = setInterval(() => {
			const msRemaining = breakEndsAt - Date.now();

			if (msRemaining <= 0) {
				clearInterval(breakReminderCountdownTimer);
				breakReminderCountdownTimer = null;
				closeBreakReminderPopup();
				showToast('Break complete. Welcome back.');
				return;
			}

			$('#breakReminderTitle').text(formatBreakCountdown(msRemaining));
		}, 1000);
	}

	// Close toast popup
	$('#closeToastPopup').on('click', function () {
		closeToastPopup();
	});
	
	// Close toast popup when link is clicked
	$('#toastLink').on('click', function () {
		closeToastPopup();
	});

	$('#closeBreakReminderPopup').on('click', function () {
		breakReminderState.dismissedUntil = Date.now() + breakReminderConfig.dismissCooldownMs;
		resetBreakReminderSession();
		persistBreakReminderState();
		closeBreakReminderPopup();
	});

	$('#takeBreakAction').on('click', function () {
		if ($('#breakReminderPopup').hasClass('break-active')) {
			closeBreakReminderPopup();
			return;
		}

		startBreakCountdown();
	});

	$('#snoozeBreakAction').on('click', function () {
		breakReminderState.snoozedUntil = Date.now() + breakReminderConfig.snoozeMs;
		breakReminderState.lastActivityAt = 0;
		persistBreakReminderState();
		closeBreakReminderPopup();
	});

	$('#dismissBreakAction').on('click', function () {
		breakReminderState.dismissedUntil = Date.now() + breakReminderConfig.dismissCooldownMs;
		resetBreakReminderSession();
		persistBreakReminderState();
		closeBreakReminderPopup();
	});
	
	// Show toast popup after a delay
	setTimeout(showRandomToastLink, 5000);
	
	// Setup coffee icon hover animation
	setupCoffeeIconAnimation();

	const welcomeText = `Welcome! This is an offline-capable, no-frills Notepad that is also a Progressive Web App (PWA).

The app offers the following set of features:

- Your notes are saved in real-time as you type.
- Installable on supported browsers for offline usage.
- "Add To Home Screen" feature on Android-supported devices to launch the app from the home screen.
- Dark mode.
- Privacy-focused - Never collects your precious data.
- Light-weight - Loads almost instantly.
- Writing timer.
- View Note Statistics.
- Snapshots.
- Ability to mimic typewriter and mechanical keyboard sounds when typing.
- Optional break reminders after long writing sessions.
- Keyboard shortcuts for common actions.
- Focus mode to leave you with a barebones and pristine editor.
- Full-screen mode for a distraction-free writing experience.
- Floating window (in supported browsers) to effectively take notes across other apps.
- Download notes as plain text, PDF, HTML, and DOCX file.
- Ability to play 20+ ambient sounds to help you focus.
- It's proudly open-source!

CAUTION: Since the app uses the browser's localStorage to store your notes, 
it's recommended that you take a backup of your notes more often using the 
"Download Notes" button or by pressing the "ctrl/command + s" keys.

Lastly, if you're using Notepad, and want to support the development, 
you can buy me a coffee — the link of which is available in the About section.

** Delete this text and start writing your notes **`;

	const darkmodeText = 'Enable dark mode [Ctrl/Cmd + M]';
	const lightmodeText = 'Enable light mode [Ctrl/Cmd + M]';
	const darkMetaColor = '#0d1117';
	const lightMetaColor = '#4d4d4d';
	const metaThemeColor = document.querySelector('meta[name=theme-color]');
	const { notepad, state, setState, removeState, get } = selector();
	const optimalLineLengthPadding = '15px 15vw 40px';

	const editorConfig = selector().defaultConfig;

	const themeConfig = {
		lightmodeText,
		darkmodeText,
		lightMetaColor,
		darkMetaColor,
		metaThemeColor
	};
	
	initUnicodePicker(notepad);

	const noteItem = state.note && state.note != '' ? state.note : welcomeText;
	const characterAndWordCountText = calculateCharactersAndWords(noteItem);

	let typewriterSoundEnabled;
	let mechanicalKeyboardSoundEnabled;
	const typeSound = new Audio('/sounds/typewriter/typewriter-key-press-02.mp3');
	const carriageReturnSound = new Audio('/sounds/typewriter/typewriter-carriage-return-01.mp3');
	const spacebarSound = new Audio('/sounds/typewriter/space.mp3');

	typeSound.volume = 0.2; // keep it subtle
	const userChosenTypewriterSound = state.userChosenTypewriterSound;
	const userChosenTypewriterVolume = state.userChosenTypewriterVolume;
	const userChosenMechanicalKeyboardSound = state.userChosenMechanicalKeyboardSound;
	const userChosenMechanicalKeyboardVolume = state.userChosenMechanicalKeyboardVolume;
	const userChosenExplodingEffect = state.userChosenExplodingEffect;
	let mechanicalKeyboard = null;
	let mechanicalKeyboardLoadPromise = null;

	let explodingEffectEnabled;
	let keyburstLayer = $('#keyburstLayer');
	let pendingKeyburst = false;
	let pendingKeyburstTarget = null;

	if (keyburstLayer.length === 0) {
		keyburstLayer = $('<div id="keyburstLayer" aria-hidden="true"></div>');
		$('body').append(keyburstLayer);
	}

	const keyburstColors = ['#ff4d6d', '#ffe66d', '#6bffb4', '#6bb7ff', '#d06bff', '#ff9f6b'];
	const keyburstParticleCount = 8;
	const keyburstMirrorProps = [
		'direction',
		'boxSizing',
		'overflowX',
		'overflowY',
		'borderTopWidth',
		'borderRightWidth',
		'borderBottomWidth',
		'borderLeftWidth',
		'borderTopStyle',
		'borderRightStyle',
		'borderBottomStyle',
		'borderLeftStyle',
		'paddingTop',
		'paddingRight',
		'paddingBottom',
		'paddingLeft',
		'fontStyle',
		'fontVariant',
		'fontWeight',
		'fontStretch',
		'fontSize',
		'lineHeight',
		'fontFamily',
		'textAlign',
		'textTransform',
		'textIndent',
		'letterSpacing',
		'wordSpacing',
		'tabSize',
		'textRendering'
	];

	function getCaretClientPosition(textarea) {
		if (!textarea || typeof textarea.selectionStart !== 'number') {
			return null;
		}

		let mirror = textarea._caretMirror;

		if (!mirror) {
			mirror = document.createElement('div');
			mirror.setAttribute('aria-hidden', 'true');
			document.body.appendChild(mirror);
			textarea._caretMirror = mirror;
		}

		const computed = window.getComputedStyle(textarea);
		const rect = textarea.getBoundingClientRect();

		keyburstMirrorProps.forEach((prop) => {
			mirror.style[prop] = computed[prop];
		});

		mirror.style.position = 'absolute';
		mirror.style.top = '0px';
		mirror.style.left = '-9999px';
		mirror.style.whiteSpace = 'pre-wrap';
		mirror.style.wordWrap = 'break-word';
		mirror.style.overflow = 'hidden';
		mirror.style.visibility = 'hidden';
		mirror.style.pointerEvents = 'none';
		const paddingLeft = parseFloat(computed.paddingLeft) || 0;
		const paddingRight = parseFloat(computed.paddingRight) || 0;
		const contentWidth = Math.max(0, textarea.clientWidth - paddingLeft - paddingRight);

		mirror.style.boxSizing = 'content-box';
		mirror.style.width = `${contentWidth}px`;
		mirror.style.height = `${textarea.clientHeight}px`;

		const value = textarea.value;
		const caretIndex = textarea.selectionStart;
		const textBefore = value.substring(0, caretIndex);
		const textAfter = value.substring(caretIndex);

		mirror.textContent = textBefore;

		const span = document.createElement('span');
		span.textContent = textAfter || '.';
		mirror.appendChild(span);

		const borderLeft = parseFloat(computed.borderLeftWidth) || 0;
		const borderTop = parseFloat(computed.borderTopWidth) || 0;
		const lineHeight = parseFloat(computed.lineHeight) || parseFloat(computed.fontSize) || 16;
		const left = rect.left + span.offsetLeft + borderLeft - textarea.scrollLeft;
		const top = rect.top + span.offsetTop + borderTop - textarea.scrollTop;

		return {
			left,
			top,
			height: lineHeight
		};
	}

	function triggerKeyburst(textarea) {
		if (!keyburstLayer.length) {
			return;
		}

		const caret = getCaretClientPosition(textarea);

		if (!caret) {
			return;
		}

		const baseX = caret.left;
		const baseY = caret.top + caret.height * 0.6;
		const layer = keyburstLayer[0];

		for (let i = 0; i < keyburstParticleCount; i++) {
			const particle = document.createElement('span');
			const angle = Math.random() * Math.PI * 2;
			const distance = 12 + Math.random() * 22;
			const size = 3 + Math.random() * 4;
			const color = keyburstColors[Math.floor(Math.random() * keyburstColors.length)];

			particle.className = 'keyburst-particle';
			particle.style.left = `${baseX}px`;
			particle.style.top = `${baseY}px`;
			particle.style.width = `${size}px`;
			particle.style.height = `${size}px`;
			particle.style.setProperty('--burst-x', `${Math.cos(angle) * distance}px`);
			particle.style.setProperty('--burst-y', `${Math.sin(angle) * distance}px`);
			particle.style.setProperty('--burst-color', color);

			layer.appendChild(particle);
			particle.addEventListener('animationend', () => {
				particle.remove();
			});
		}
	}

	// Initialize typewriter sound preference
	if (!userChosenTypewriterSound) {
		typewriterSoundEnabled = editorConfig.defaultTypewriterSound;
		$('#typewriterSound').prop('checked', typewriterSoundEnabled);
	} else {
		typewriterSoundEnabled = userChosenTypewriterSound == 'Yes';
		$('#typewriterSound').prop('checked', typewriterSoundEnabled);
	}

	mechanicalKeyboardSoundEnabled = userChosenMechanicalKeyboardSound == 'Yes';
	$('#mechanicalKeyboardSound').prop('checked', mechanicalKeyboardSoundEnabled);
	if (mechanicalKeyboardSoundEnabled && typewriterSoundEnabled) {
		typewriterSoundEnabled = false;
		$('#typewriterSound').prop('checked', false);
		localStorage.setItem('userChosenTypewriterSound', 'No');
	}

	if (typewriterSoundEnabled) {
		$('.typewriter-sound-switch .typewriter-switch-volume').show();
	} else {
		$('.typewriter-sound-switch .typewriter-switch-volume').hide();
	}
	$('.mechanical-keyboard-switch .typewriter-switch-volume').toggle(mechanicalKeyboardSoundEnabled);

	if (!userChosenTypewriterVolume) {
		$('#typewriterVolume').val(editorConfig.defaultTypewriterVolume);
		$('#typewriterVolumeValue').text(editorConfig.defaultTypewriterVolume + '%');
	}else {
		$('#typewriterVolume').val(userChosenTypewriterVolume);
		$('#typewriterVolumeValue').text(userChosenTypewriterVolume + '%');
	}

	const mechanicalKeyboardVolume = userChosenMechanicalKeyboardVolume || 55;
	$('#mechanicalKeyboardVolume').val(mechanicalKeyboardVolume);
	$('#mechanicalKeyboardVolumeValue').text(mechanicalKeyboardVolume + '%');

	function loadMechanicalKeyboard() {
		if (!mechanicalKeyboardLoadPromise) {
			mechanicalKeyboardLoadPromise = import('./vendor/clackety/index.js')
				.then(({ clackety }) => {
					mechanicalKeyboard = clackety({
						target: notepad.note[0],
						switch: 'everglide-oreo',
						volume: Number($('#mechanicalKeyboardVolume').val()) / 100,
						pitch: 0.01,
						stereo: 0.15,
						autoResume: true
					});
					return mechanicalKeyboard;
				})
				.catch((error) => {
					console.warn('Unable to load Clackety:', error);
					mechanicalKeyboardLoadPromise = null;
					return null;
				});
		}

		return mechanicalKeyboardLoadPromise;
	}

	async function enableMechanicalKeyboardSound() {
		const keyboard = await loadMechanicalKeyboard();
		if (!keyboard) return false;
		keyboard.setVolume(Number($('#mechanicalKeyboardVolume').val()) / 100);
		await keyboard.enable();
		return true;
	}

	// Restore the listener when the preference was enabled before a reload.
	// Clackety keeps the audio context suspended until the first user gesture,
	// but it can safely attach its listeners and preload the local sound pack now.
	if (mechanicalKeyboardSoundEnabled) {
		enableMechanicalKeyboardSound().catch((error) => {
			console.warn('Unable to restore Clackety:', error);
		});
	}

	// Initialize explosion effect preference
	if (!userChosenExplodingEffect) {
		explodingEffectEnabled = editorConfig.defaultExplodingEffect;
		$('#explodingEffect').prop('checked', explodingEffectEnabled);
	} else {
		explodingEffectEnabled = userChosenExplodingEffect == 'Yes';
		$('#explodingEffect').prop('checked', explodingEffectEnabled);
	}
	
	function playTypeSound() {
		if (!typewriterSoundEnabled) return;
		
		// Clone so rapid typing doesn't cut the previous sound
		const s = typeSound.cloneNode();

		// Add random pitch for realism (±5% variation)
		s.playbackRate = 0.95 + Math.random() * 0.1;
		const currentVolume = localStorage.getItem('userChosenTypewriterVolume');
		s.volume = currentVolume ? (currentVolume / 100) : (editorConfig.defaultTypewriterVolume / 100);
		s.play();
	}

	notepad.note.on('keydown', (e) => {
		const shouldExplode = explodingEffectEnabled
			&& !e.ctrlKey
			&& !e.metaKey
			&& !e.altKey
			&& (e.key.length === 1 || e.key === 'Enter');

		if (shouldExplode) {
			pendingKeyburst = true;
			pendingKeyburstTarget = e.target;
		}

		if (e.key === 'Enter') {
			if (typewriterSoundEnabled) {
				const s = carriageReturnSound.cloneNode();
				const currentVolume = localStorage.getItem('userChosenTypewriterVolume');
				s.volume = currentVolume ? (currentVolume / 100) : (editorConfig.defaultTypewriterVolume / 100);
				s.play();
			}

			return;
		} else if (e.key === ' ') {
			if (typewriterSoundEnabled) {
				const s = spacebarSound.cloneNode();
				const currentVolume = localStorage.getItem('userChosenTypewriterVolume');
				s.volume = currentVolume ? (currentVolume / 100) : (editorConfig.defaultTypewriterVolume / 100);
				s.play();
			}

			return;
		}

		const isPrintable = (
			// Single character keys (letters, numbers, symbols)
			e.key.length === 1 || 
			// Common editing keys
			[
				'Delete', 'Backspace', 'Enter', ' ', 'Space', 
				'ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown',
				'Home', 'End', 'PageUp', 'PageDown'
			].includes(e.key) ||
			// Mobile-specific keys and special cases
			e.key === 'Unidentified' ||  // Some mobile keyboards
			e.key === 'Process' ||       // Some IME inputs
			e.key === 'Dead' ||          // Dead keys (for accents)
			e.key === 'Compose'          // Compose key
		);

		if (isPrintable) {
			playTypeSound();
		}
	});

	// Handle editor auto-scroll for long notes
	var styles = window.getComputedStyle(notepad.note[0]);
    var paddingBottom = parseInt(styles.paddingBottom, 10) || 0;

	let pendingAutoScrollRaf = null;
	let pendingAutoScrollEl = null;

	notepad.note.on('input', (e) => {
		pendingAutoScrollEl = e.target;

		if (pendingAutoScrollRaf) return;

		pendingAutoScrollRaf = requestAnimationFrame(() => {
			pendingAutoScrollRaf = null;

			const textarea = pendingAutoScrollEl;
			if (!textarea) return;

			if (textarea.selectionStart >= textarea.value.length) {
				textarea.scrollTop = textarea.scrollHeight + paddingBottom;
			}
		});
	});
	// Handle editor auto-scroll for long notes

	notepad.note.on('input', (e) => {
		trackWritingActivity();

		if (!explodingEffectEnabled) {
			pendingKeyburst = false;
			pendingKeyburstTarget = null;
			return;
		}

		const inputType = (e.originalEvent && e.originalEvent.inputType) ? e.originalEvent.inputType : e.inputType;
		const isInsert = pendingKeyburst || (inputType && inputType.startsWith('insert') && inputType !== 'insertFromPaste' && inputType !== 'insertFromDrop');

		if (!isInsert) {
			pendingKeyburst = false;
			pendingKeyburstTarget = null;
			return;
		}

		const target = pendingKeyburstTarget || e.target;
		pendingKeyburst = false;
		pendingKeyburstTarget = null;

		requestAnimationFrame(() => {
			triggerKeyburst(target);
		});
	});

	document.addEventListener('visibilitychange', () => {
		if (document.hidden && breakRemindersEnabled) {
			breakReminderState.lastActivityAt = 0;
			persistBreakReminderState();
		}
	});

	// Handle typewriter sound toggle
	$('#typewriterSound').on('change', function() {
		const isEnabled = $(this).is(':checked');
		localStorage.setItem('userChosenTypewriterSound', isEnabled ? 'Yes' : 'No');
		typewriterSoundEnabled = isEnabled;

		if (isEnabled) {
			mechanicalKeyboardSoundEnabled = false;
			$('#mechanicalKeyboardSound').prop('checked', false);
			localStorage.setItem('userChosenMechanicalKeyboardSound', 'No');
			mechanicalKeyboard?.disable();
			$('.mechanical-keyboard-switch .typewriter-switch-volume').hide();
			$('.typewriter-sound-switch .typewriter-switch-volume').show();
		} else {
			$('.typewriter-sound-switch .typewriter-switch-volume').hide();
		}
	});

	// Clackety and the typewriter sound share the same typing gesture. Keep
	// them mutually exclusive and enable Clackety from the user's click.
	$('#mechanicalKeyboardSound').on('change', async function() {
		const isEnabled = $(this).is(':checked');
		mechanicalKeyboardSoundEnabled = isEnabled;
		localStorage.setItem('userChosenMechanicalKeyboardSound', isEnabled ? 'Yes' : 'No');

		if (!isEnabled) {
			mechanicalKeyboard?.disable();
			$('.mechanical-keyboard-switch .typewriter-switch-volume').hide();
			return;
		}

		typewriterSoundEnabled = false;
		$('#typewriterSound').prop('checked', false);
		localStorage.setItem('userChosenTypewriterSound', 'No');
		$('.typewriter-sound-switch .typewriter-switch-volume').hide();
		$('.mechanical-keyboard-switch .typewriter-switch-volume').show();

		try {
			if (!(await enableMechanicalKeyboardSound())) {
				throw new Error('Clackety failed to load');
			}
		} catch (error) {
			console.warn('Unable to enable Clackety:', error);
			mechanicalKeyboardSoundEnabled = false;
			$('#mechanicalKeyboardSound').prop('checked', false);
			localStorage.setItem('userChosenMechanicalKeyboardSound', 'No');
			$('.mechanical-keyboard-switch .typewriter-switch-volume').hide();
			showToast('Mechanical keyboard sound could not be loaded.');
		}
	});

	// Handle explosion effect toggle
	$('#explodingEffect').on('change', function() {
		const isEnabled = $(this).is(':checked');
		setState('userChosenExplodingEffect', isEnabled ? 'Yes' : 'No');
		explodingEffectEnabled = isEnabled;
	});

	// Handle auto-pairing toggle
	$('#autoPairing').on('change', function() {
		const isEnabled = $(this).is(':checked');
		setState('userChosenAutoPairing', isEnabled ? 'Yes' : 'No');
	});

	// Handle smart auto-list toggle
	$('#autoListContinuation').on('change', function() {
		const isEnabled = $(this).is(':checked');
		setState('userChosenAutoListContinuation', isEnabled ? 'Yes' : 'No');
	});

	// Handle typewriter volume change
	let volumePreviewTimer = null;
	$('#typewriterVolume').on('input', function() {
		const volume = $(this).val();
		localStorage.setItem('userChosenTypewriterVolume', volume);

		if (typewriterSoundEnabled) {
			typeSound.volume = volume / 100;
			carriageReturnSound.volume = volume / 100;
			$('#typewriterVolumeValue').text(volume + '%');
		}

		// Clear previous preview timer
		clearTimeout(volumePreviewTimer);

		// Set new preview timer (user stopped sliding for 500ms)
		volumePreviewTimer = setTimeout(() => {
			playTypeSound();
		}, 500);
	});

	$('#mechanicalKeyboardVolume').on('input', function() {
		const volume = $(this).val();
		localStorage.setItem('userChosenMechanicalKeyboardVolume', volume);
		$('#mechanicalKeyboardVolumeValue').text(volume + '%');
		mechanicalKeyboard?.setVolume(volume / 100);
	});

	notepad.wordCount.text(characterAndWordCountText);
	notepad.note.val(noteItem);

	$('[data-toggle="tooltip"]').tooltip({
		container: 'body'
	});

	if (!state.isUserPreferredTheme) {
		setState('isUserPreferredTheme', 'false');
	}

	if (state.userChosenFontSize) {
		notepad.note.css('font-size', state.userChosenFontSize + 'px');
		notepad.fontSize.val(state.userChosenFontSize);
	} else {
		resetFontSize(editorConfig.defaultFontSize);
	}

	if (state.userChosenFontWeight) {
		notepad.note.css('font-weight', state.userChosenFontWeight);
		notepad.fontWeight.val(state.userChosenFontWeight);
	} else {
		resetFontWeight(editorConfig.defaultFontWeight);
	}

	if (state.userChosenLineHeight) {
		notepad.note.css('line-height', state.userChosenLineHeight + 'px');
		notepad.lineHeight.val(state.userChosenLineHeight);
	} else {
		resetLineHeight(editorConfig.defaultLineHeight);
	}

	const userChosenWordCountPillSelected = state.userChosenWordCountPillSelected

	if (userChosenWordCountPillSelected) {
		if (userChosenWordCountPillSelected === 'Yes') {
			notepad.wordCountContainer.show();
			notepad.frostedGlassPillPref.show();
			notepad.wordCountPref.removeClass('remove-border-bottom');
		} else {
			notepad.wordCountContainer.hide();
			notepad.frostedGlassPillPref.hide();
			notepad.wordCountPref.addClass('remove-border-bottom');
		}
		notepad.showWordCountPill.prop('checked', userChosenWordCountPillSelected === 'Yes');
	} else {
		notepad.wordCountContainer.show();
		notepad.frostedGlassPillPref.show();
		notepad.wordCountPref.removeClass('remove-border-bottom');
		notepad.showWordCountPill.prop('checked', true);
	}

	const userChosenTransparentWordCountPillSelected = state.userChosenTransparentWordCountPillSelected;

	if (userChosenTransparentWordCountPillSelected) {
		userChosenTransparentWordCountPillSelected === 'Yes' ? notepad.wordCountContainer.addClass('transparency') : notepad.wordCountContainer.removeClass('transparency');
		notepad.transparentWordCountPill.prop('checked', userChosenTransparentWordCountPillSelected === 'Yes');
	} else {
		notepad.wordCountContainer.removeClass('transparency');
		notepad.transparentWordCountPill.prop('checked', false);
	}

	if (state.userChosenWriteDirection) {
		notepad.note.css('direction', state.userChosenWriteDirection);
		notepad.writeDirection.val(state.userChosenWriteDirection);
	} else {
		resetWriteDirection(editorConfig.defaultWriteDirection);
	}

	if (state.userChosenTexture) {
		const allowedTextures = ['normal', 'vellum', 'dotted', 'graph', 'chessboard', 'starfield', 'grain', 'linen', 'recycled', 'newspaper', 'marble'];

		if (allowedTextures.includes(state.userChosenTexture)) {
			$(document.body).removeClass('vellum-paper dotted-paper graph-paper chessboard-paper starfield-paper grain-paper linen-paper recycled-paper newspaper-paper marble-paper');

			if (state.userChosenTexture == 'vellum') {
				$(document.body).addClass('vellum-paper');
			} else if (state.userChosenTexture == 'dotted') {
				$(document.body).addClass('dotted-paper');
			} else if (state.userChosenTexture == 'graph') {
				$(document.body).addClass('graph-paper');
			} else if (state.userChosenTexture == 'chessboard') {
				$(document.body).addClass('chessboard-paper');
			} else if (state.userChosenTexture == 'starfield') {
				$(document.body).addClass('starfield-paper');
			} else if (state.userChosenTexture == 'grain') {
				$(document.body).addClass('grain-paper');
			} else if (state.userChosenTexture == 'linen') {
				$(document.body).addClass('linen-paper');
			} else if (state.userChosenTexture == 'recycled') {
				$(document.body).addClass('recycled-paper');
			} else if (state.userChosenTexture == 'newspaper') {
				$(document.body).addClass('newspaper-paper');
			} else if (state.userChosenTexture == 'marble') {
				$(document.body).addClass('marble-paper');
			}

			notepad.texture.val(state.userChosenTexture);
		} else {
			removeState('userChosenTexture');
			resetTexture(editorConfig.defaultTexture);
		}
	}

	if (state.userChosenOptimalLineLengthSelected) {
		const textArea = document.getElementById('note');

		if (state.userChosenOptimalLineLengthSelected === 'Yes') {
			textArea.style.padding = optimalLineLengthPadding;
		} else {
			textArea.style.padding = editorConfig.defaultOptimalLineLengthPadding;
		}

		notepad.optimalLineLength.prop('checked', state.userChosenOptimalLineLengthSelected === 'Yes');
	} else {
		notepad.optimalLineLength.prop('checked', false);
	}

	if (state.userChosenSpellCheck) {
		if (state.userChosenSpellCheck === 'Yes') {
			notepad.note.attr('spellcheck', true);
		} else {
			notepad.note.attr('spellcheck', false);
		}

		notepad.spellCheck.prop('checked', state.userChosenSpellCheck === 'Yes');
	} else {
		notepad.spellCheck.prop('checked', true);
	}

	if (state.userChosenTabIndentation) {
		notepad.tabIndentation.prop('checked', state.userChosenTabIndentation === 'Yes');
	} else {
		notepad.tabIndentation.prop('checked', false);
	}

	if (state.userChosenBreakReminders) {
		const isBreakRemindersEnabled = state.userChosenBreakReminders === 'Yes';
		notepad.breakReminders.prop('checked', isBreakRemindersEnabled);

		if (isBreakRemindersEnabled) {
			enableBreakReminders();
		} else {
			disableBreakReminders();
		}
	} else {
		notepad.breakReminders.prop('checked', editorConfig.defaultBreakReminders);
		disableBreakReminders();
	}

	if (state.userChosenAutoPairing) {
		notepad.autoPairing.prop('checked', state.userChosenAutoPairing === 'Yes');
	} else {
		notepad.autoPairing.prop('checked', editorConfig.defaultAutoPairing);
	}

	if (state.userChosenAutoListContinuation) {
		notepad.autoListContinuation.prop('checked', state.userChosenAutoListContinuation === 'Yes');
	} else {
		notepad.autoListContinuation.prop('checked', editorConfig.defaultAutoListContinuation);
	}

	if (state.mode && state.mode === 'dark') {
		enableDarkMode(lightmodeText, darkMetaColor, metaThemeColor);

		$('input[name="themes"][value="dark"]').prop('checked', true);
	} else if (state.mode && state.mode === 'light') {
		enableLightMode(darkmodeText, lightMetaColor, metaThemeColor);

		$('input[name="themes"][value="light"]').prop('checked', true);	
	} else {
		enableDeviceTheme(themeConfig);

		$('input[name="themes"][value="device"]').prop('checked', true);
	}

	const themeRadios = document.querySelectorAll('input[name="themes"]');

    themeRadios.forEach(radio => {
        radio.addEventListener('change', (event) => {
            switch (event.target.value) {
				case 'dark':
					enableDarkMode(lightmodeText, darkMetaColor, metaThemeColor);
					break;
				case 'light':
					enableLightMode(darkmodeText, lightMetaColor, metaThemeColor);
					break;
				case 'device':
					enableDeviceTheme(themeConfig);
					break;
			}

			syncPictureInPictureTheme(activePipWindow);
        });
    });

	notepad.note.on('input', debounce(function () {
		setState('note', get(this).val());
		updateWordCountPill(get(this).val());
	}, 500));

	function romanToNumber(value) {
		const roman = value.toUpperCase();
		if (!/^(?=[MDCLXVI])M{0,3}(CM|CD|D?C{0,3})(XC|XL|L?X{0,3})(IX|IV|V?I{0,3})$/.test(roman)) {
			return null;
		}

		const values = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 };
		let total = 0;
		for (let i = 0; i < roman.length; i++) {
			const current = values[roman[i]];
			const next = values[roman[i + 1]] || 0;
			total += current < next ? -current : current;
		}
		return total;
	}

	function numberToRoman(value) {
		if (value < 1 || value > 3999) return null;

		const numerals = [
			[1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'],
			[100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'],
			[10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']
		];
		let result = '';
		for (const [number, numeral] of numerals) {
			while (value >= number) {
				result += numeral;
				value -= number;
			}
		}
		return result;
	}

	function incrementListMarker(marker) {
		if (/^\d+$/.test(marker)) {
			return String(Number(marker) + 1);
		}

		if (/^[-*+]$/.test(marker)) {
			return marker;
		}

		const romanValue = romanToNumber(marker);
		// Single lowercase letters are normally alphabetic list markers. Treat
		// lowercase Roman numerals as Roman only once they are unambiguous
		// (for example, ii. or iv.); uppercase markers remain Roman-compatible.
		const isUnambiguousRoman = marker.length > 1 || marker === marker.toUpperCase();
		if (romanValue !== null && isUnambiguousRoman) {
			const nextRoman = numberToRoman(romanValue + 1);
			return marker === marker.toUpperCase() ? nextRoman : nextRoman.toLowerCase();
		}

		if (/^[a-z]+$/i.test(marker)) {
			const isUpperCase = marker === marker.toUpperCase();
			let value = 0;
			for (const character of marker.toUpperCase()) {
				value = value * 26 + character.charCodeAt(0) - 64;
			}
			value += 1;
			let result = '';
			while (value > 0) {
				value -= 1;
				result = String.fromCharCode(65 + (value % 26)) + result;
				value = Math.floor(value / 26);
			}
			return isUpperCase ? result : result.toLowerCase();
		}

		return null;
	}

	function insertTextWithUndo(textarea, text, start, end) {
		textarea.focus();
		textarea.setSelectionRange(start, end);

		// execCommand keeps the insertion in the browser's native undo history.
		if (document.execCommand('insertText', false, text)) return;

		// Fallback for browsers that no longer support execCommand.
		textarea.setRangeText(text, start, end, 'end');
		textarea.dispatchEvent(new Event('input', { bubbles: true }));
	}

	function deleteTextWithUndo(textarea, start, end) {
		textarea.focus();
		textarea.setSelectionRange(start, end);

		// Keep paired-character deletion in the browser's native undo history.
		if (document.execCommand('delete')) return;

		// Fallback for browsers that no longer support execCommand.
		textarea.setRangeText('', start, end, 'start');
		textarea.dispatchEvent(new Event('input', { bubbles: true }));
	}

	function continueListOnEnter(textarea) {
		if (textarea.selectionStart !== textarea.selectionEnd) return false;

		const cursor = textarea.selectionStart;
		const lineStart = textarea.value.lastIndexOf('\n', cursor - 1) + 1;
		const lineEndIndex = textarea.value.indexOf('\n', cursor);
		const lineEnd = lineEndIndex === -1 ? textarea.value.length : lineEndIndex;
		const beforeCursor = textarea.value.slice(lineStart, cursor);
		const match = beforeCursor.match(/^(\s*)(?:(\d+|[A-Za-z]+)([.)])|([-*+]))([ \t]+)(.*)$/);

		if (!match) return false;

		const indent = match[1];
		const marker = match[2] || match[4];
		const delimiter = match[3] || '';
		const whitespace = match[5];
		const contentBeforeCursor = match[6];
		const nextMarker = incrementListMarker(marker);

		// Pressing Enter on an empty item exits the list without affecting ordinary notes.
		if (cursor >= lineEnd && contentBeforeCursor.trim() === '') {
			insertTextWithUndo(textarea, '\n', lineStart, cursor);
			return true;
		}

		if (nextMarker === null) return false;

		const continuation = `\n${indent}${nextMarker}${delimiter}${whitespace}`;
		insertTextWithUndo(textarea, continuation, cursor, cursor);
		return true;
	}

	notepad.note.keydown(function (e) {
		const tabIndentation = notepad.tabIndentation.prop('checked');
		const autoPairing = notepad.autoPairing.prop('checked');
		const autoListContinuation = notepad.autoListContinuation.prop('checked');

		if (e.key === 'Enter' && autoListContinuation && !e.shiftKey && !e.ctrlKey && !e.metaKey && !e.altKey) {
			if (continueListOnEnter(e.target)) {
				e.preventDefault();
				return;
			}
		}

		if (e.key === "Tab" && tabIndentation) {
			e.preventDefault(); 
	
			let textarea = e.target;
			let start = textarea.selectionStart;
			let end = textarea.selectionEnd;
			let tabCharacter = "\t";
	
			if (start === end) {
				// Single cursor position: Insert tab
				document.execCommand("insertText", false, tabCharacter);
				textarea.selectionStart = textarea.selectionEnd = start + tabCharacter.length;
			} else {
				// Multi-line selection: Add tab to each line
				let value = textarea.value;
				let selectedText = value.substring(start, end);
				let lines = selectedText.split("\n");
	
				if (e.shiftKey) {
					// Shift+Tab: Remove leading tab if present
					let unindentedLines = lines.map(line =>
						line.startsWith(tabCharacter) ? line.substring(tabCharacter.length) : line
					);
					document.execCommand("insertText", false, unindentedLines.join("\n"));
				} else {
					// Tab: Indent each line
					let indentedLines = lines.map(line => tabCharacter + line);
					document.execCommand("insertText", false, indentedLines.join("\n"));
				}
			}
		}

		// Auto-pair brackets and quotes
		if (autoPairing && !e.ctrlKey && !e.metaKey && !e.altKey) {
			const pairs = {
				'(': ')',
				'[': ']',
				'{': '}',
				'"': '"',
				"'": "'"
			};

			if (e.key === 'Backspace') {
				const textarea = e.target;
				const start = textarea.selectionStart;
				const end = textarea.selectionEnd;
				const value = textarea.value;
				const openingCharacter = value[start - 1];

				if (
					start === end &&
					start > 0 &&
					pairs[openingCharacter] === value[start]
				) {
					e.preventDefault();
					deleteTextWithUndo(textarea, start - 1, start + 1);
					return;
				}
			}

			const char = e.key;
			const closingChar = pairs[char];

			if (closingChar) {
				const textarea = e.target;
				const start = textarea.selectionStart;
				const end = textarea.selectionEnd;
				const value = textarea.value;

				// Check if the next character is the matching closing character
				if (start === end && start < value.length && value[start] === closingChar) {
					// Skip over the existing closing character
					e.preventDefault();
					textarea.selectionStart = textarea.selectionEnd = start + 1;
					return;
				}

				// For quotes, check if the previous character is a letter (contraction case)
				if ((char === '"' || char === "'") && start > 0) {
					const prevChar = value[start - 1];
					if (/[a-zA-Z]/.test(prevChar)) {
						// Don't auto-pair if it's likely a contraction
						return;
					}
				}

				// Insert both opening and closing characters
				e.preventDefault();
				insertTextWithUndo(textarea, char + closingChar, start, end);

				// Position cursor between the pair while retaining native undo history.
				textarea.selectionStart = textarea.selectionEnd = start + 1;
			}
		}
	});

	notepad.clearNotes.on('click', function () {
		deleteNotes();
	});

	notepad.copyToClipboard.click(function () {
		copyNotesToClipboard(notepad.note.val());
	})

	notepad.downloadNotes.click(function (e) {
		e.stopPropagation(); // Stop click event from bubbling
		$('#iconDropdown').toggleClass('show');
		$('#moreToolsDropdown').removeClass('show');
	})

	notepad.moreTools.click(function (e) {
		e.stopPropagation(); // Stop click event from bubbling
		$('#moreToolsDropdown').toggleClass('show');
		$('#iconDropdown').removeClass('show');
	})

	notepad.downloadNotesPlain.click(async function (e) {
		const fileNameToSaveAs = await promptForDownloadFileName('txt', 'plain text');
		if (fileNameToSaveAs) {
			saveTextAsFile(note.value, fileNameToSaveAs);
		}
	});

	notepad.downloadNotesPdf.click(async function (e) {
		const fileNameToSaveAs = await promptForDownloadFileName('pdf', 'PDF');
		if (fileNameToSaveAs) {
			exportNotesAsPDF(note.value, fileNameToSaveAs);
		}
	});

	notepad.downloadNotesDocx.click(async function (e) {
		const fileNameToSaveAs = await promptForDownloadFileName('docx', 'DOCX');
		if (fileNameToSaveAs) {
			exportNotesAsDocx(note.value, fileNameToSaveAs);
		}
	});

	notepad.downloadNotesHtml.click(async function (e) {
		const fileNameToSaveAs = await promptForDownloadFileName('html', 'HTML');
		if (fileNameToSaveAs) {
			downloadHTML(note.value, fileNameToSaveAs);
		}
	});

	// Close dropdown if clicked outside
	$(document).on('click', function () {
		$('#iconDropdown').removeClass('show');
		$('#moreToolsDropdown').removeClass('show');
	});

	notepad.fullScreenButton.click(function () {
		toggleFullScreen();
	})

	const navbarNav = $('.navbar-flex');
	const navbarNavToggle = $('#navbarNavToggle');
	let navbarNavCollapseTimer;
	const navbarNavAutoCloseDelay = 4000;

	const clearNavbarNavCollapseTimer = () => {
		clearTimeout(navbarNavCollapseTimer);
	};

	const collapseNavbarNav = () => {
		clearNavbarNavCollapseTimer();
		navbarNavToggle
			.attr('aria-expanded', 'false')
			.attr('aria-label', 'Show navigation tools')
			.attr('title', 'Show navigation tools');
		navbarNav.removeClass('navbar-nav-expanded');
	};

	const scheduleNavbarNavCollapse = () => {
		clearNavbarNavCollapseTimer();

		if (
			navbarNavToggle.attr('aria-expanded') !== 'true' ||
			navbarNav.is(':hover') ||
			navbarNav.find(':focus').length
		) {
			return;
		}

		navbarNavCollapseTimer = setTimeout(collapseNavbarNav, navbarNavAutoCloseDelay);
	};

	navbarNav.on('mouseenter mousemove focusin', clearNavbarNavCollapseTimer);
	navbarNav.on('mouseleave focusout', function () {
		setTimeout(scheduleNavbarNavCollapse, 0);
	});

	navbarNavToggle.on('click', function () {
		const isExpanded = $(this).attr('aria-expanded') === 'true';
		const nextExpandedState = !isExpanded;

		$(this)
			.attr('aria-expanded', nextExpandedState)
			.attr('aria-label', nextExpandedState ? 'Hide navigation tools' : 'Show navigation tools')
			.attr('title', nextExpandedState ? 'Hide navigation tools' : 'Show navigation tools');
		navbarNav.toggleClass('navbar-nav-expanded', nextExpandedState);
		clearNavbarNavCollapseTimer();
	})

	notepad.focusModeButton.click(function () {
		toggleFocusMode(notepad);
	})

	notepad.focusModeCloseButton.click(function () {
		turnOffFocusMode(notepad);
	})

	// Update statistics when modal is shown
	notepad.statisticsModal.on('show.bs.modal', function () {
		const noteText = notepad.note.val();
		const stats = calculateNoteStatistics(noteText);

		$('#statWords').text(stats.words);
		$('#statCharacters').text(stats.characters);
		$('#statSentences').text(stats.sentences);
		$('#statParagraphs').text(stats.paragraphs);
		$('#statAvgWordLength').text(stats.averageWordLength);
		$('#statReadingTime').text(stats.readingTime);
		$('#statUniqueWords').text(stats.uniqueWords);
		$('#statMostCommonWord').text(stats.mostCommonWord);
		$('#statLexicalDensity').text(stats.lexicalDensityScore);
		$('#statReadabilityScore').text(stats.readabilityScore);
		$('#statEstimatedPages').text(stats.estimatedPages);
		$('#statEstimatedSpeakingTime').text(stats.estimatedSpeakingTime);
	});

	notepad.closeDonationPopup.click(function () {
		notepad.stickyNotice.remove();
		setState('hasUserDismissedDonationPopup', 'true');
	});

	notepad.fontSize.on('change', function (e) {
		const fontSizeSelected = this.value;

		notepad.note.css('font-size', fontSizeSelected + 'px');
		setState('userChosenFontSize', fontSizeSelected);
	});

	notepad.lineHeight.on('change', function (e) {
		const lineHeightSelected = this.value;

		notepad.note.css('line-height', lineHeightSelected + 'px');
		setState('userChosenLineHeight', lineHeightSelected);
	});

	notepad.fontWeight.on('change', function (e) {
		const fontWeightSelected = this.value;

		notepad.note.css('font-weight', fontWeightSelected);
		setState('userChosenFontWeight', fontWeightSelected);
	});

	notepad.writeDirection.on('change', function (e) {
		const writeDirectionSelected = this.value;

		notepad.note.css('direction', writeDirectionSelected);
		setState('userChosenWriteDirection', writeDirectionSelected);
	});

	notepad.texture.on('change', function (e) {
		const textureSelected = this.value;

		$(document.body).removeClass('vellum-paper dotted-paper graph-paper chessboard-paper starfield-paper grain-paper linen-paper recycled-paper newspaper-paper marble-paper');

		if (textureSelected == 'vellum') {
			$(document.body).addClass('vellum-paper');
		} else if (textureSelected == 'dotted') {
			$(document.body).addClass('dotted-paper');
		} else if (textureSelected == 'graph') {
			$(document.body).addClass('graph-paper');
		} else if (textureSelected == 'chessboard') {
			$(document.body).addClass('chessboard-paper');
		} else if (textureSelected == 'starfield') {
			$(document.body).addClass('starfield-paper');
		} else if (textureSelected == 'grain') {
			$(document.body).addClass('grain-paper');
		} else if (textureSelected == 'linen') {
			$(document.body).addClass('linen-paper');
		} else if (textureSelected == 'recycled') {
			$(document.body).addClass('recycled-paper');
		} else if (textureSelected == 'newspaper') {
			$(document.body).addClass('newspaper-paper');
		} else if (textureSelected == 'marble') {
			$(document.body).addClass('marble-paper');
		}

		setState('userChosenTexture', textureSelected);
	});

	notepad.showWordCountPill.on('change', function (e) {
		if ($(this).is(':checked')) {
			notepad.wordCountContainer.show();
			notepad.frostedGlassPillPref.show();
			notepad.wordCountPref.removeClass('remove-border-bottom');
			setState('userChosenWordCountPillSelected', 'Yes');
		} else {
			notepad.wordCountContainer.hide();
			notepad.frostedGlassPillPref.hide();
			notepad.wordCountPref.addClass('remove-border-bottom');
			setState('userChosenWordCountPillSelected', 'No');
		}
	});

	notepad.transparentWordCountPill.on('change', function (e) {
		if ($(this).is(':checked')) {
			notepad.wordCountContainer.addClass('transparency');
			setState('userChosenTransparentWordCountPillSelected', 'Yes');
		} else {
			notepad.wordCountContainer.removeClass('transparency');
			setState('userChosenTransparentWordCountPillSelected', 'No');
		}
	});

	notepad.optimalLineLength.on('change', function (e) {
		const textArea = document.getElementById('note');

		if ($(this).is(':checked')) {
			textArea.style.padding = optimalLineLengthPadding;
			setState('userChosenOptimalLineLengthSelected', 'Yes');
		} else {
			textArea.style.padding = editorConfig.defaultOptimalLineLengthPadding;
			setState('userChosenOptimalLineLengthSelected', 'No');
		}
	})

	notepad.spellCheck.on('change', function (e) {
		if ($(this).is(':checked')) {
			notepad.note.attr('spellcheck', true);
			setState('userChosenSpellCheck', 'Yes');
		} else {
			notepad.note.attr('spellcheck', false);
			setState('userChosenSpellCheck', 'No');
		}
	})

	notepad.tabIndentation.on('change', function (e) {
		if ($(this).is(':checked')) {
			setState('userChosenTabIndentation', 'Yes');
		} else {
			setState('userChosenTabIndentation', 'No');
		}
	})

	notepad.breakReminders.on('change', function () {
		const isEnabled = $(this).is(':checked');
		setState('userChosenBreakReminders', isEnabled ? 'Yes' : 'No');

		if (isEnabled) {
			enableBreakReminders();
		} else {
			disableBreakReminders();
		}
	})

	notepad.resetPreferences.click(function () {
		if (selector().state.userChosenFontSize) {
			removeState('userChosenFontSize');
			resetFontSize(editorConfig.defaultFontSize);
		}

		if (selector().state.userChosenLineHeight) {
			removeState('userChosenLineHeight');
			resetLineHeight(editorConfig.defaultLineHeight);
		}

		if (selector().state.userChosenFontWeight) {
			removeState('userChosenFontWeight');
			resetFontWeight(editorConfig.defaultFontWeight);
		}

		if (selector().state.userChosenWordCountPillSelected) {
			removeState('userChosenWordCountPillSelected');
			resetShowWordCountPill(editorConfig.defaultShowWordCountPill);
		}

		if (selector().state.userChosenWriteDirection) {
			removeState('userChosenWriteDirection');
			resetWriteDirection(editorConfig.defaultWriteDirection);
		}

		if (selector().state.userChosenTexture) {
			removeState('userChosenTexture');
			resetTexture(editorConfig.defaultTexture);
		}

		if (selector().state.userChosenOptimalLineLengthSelected) {
			removeState('userChosenOptimalLineLengthSelected');
			resetOptimalLineLength(editorConfig.defaultOptimalLineLengthPadding, editorConfig.defaultOptimalLineLength);
		}

		if (selector().state.selectedFont) {
			removeState('selectedFont');
			resetFont(editorConfig.defaultFont);
		}

		if (selector().state.userChosenSpellCheck) {
			removeState('userChosenSpellCheck');
			notepad.note.attr('spellcheck', false);
			notepad.spellCheck.prop('checked', editorConfig.defaultSpellCheck);
		}

		if (selector().state.userChosenTabIndentation) {
			removeState('userChosenTabIndentation');
			notepad.tabIndentation.prop('checked', editorConfig.defaultTabIndentation);
		}

		if (selector().state.userChosenTransparentWordCountPillSelected) {
			removeState('userChosenTransparentWordCountPillSelected');
			notepad.wordCountContainer.removeClass('transparency')
			notepad.transparentWordCountPill.prop('checked', editorConfig.defaultTransparentWordCountPillSelected);
		}

		if (selector().state.userChosenTypewriterSound) {
			removeState('userChosenTypewriterSound');
			typewriterSoundEnabled = editorConfig.defaultTypewriterSound;
			$('#typewriterSound').prop('checked', typewriterSoundEnabled);
			$('.typewriter-switch-volume').hide();
		}

		if (selector().state.userChosenTypewriterVolume) {
			removeState('userChosenTypewriterVolume');
			$('#typewriterVolume').val(editorConfig.defaultTypewriterVolume);
			$('#typewriterVolumeValue').text(editorConfig.defaultTypewriterVolume + '%');
		}

		if (selector().state.userChosenMechanicalKeyboardSound) {
			removeState('userChosenMechanicalKeyboardSound');
			mechanicalKeyboardSoundEnabled = false;
			mechanicalKeyboard?.disable();
			$('#mechanicalKeyboardSound').prop('checked', false);
			$('.mechanical-keyboard-switch .typewriter-switch-volume').hide();
		}

		if (selector().state.userChosenMechanicalKeyboardVolume) {
			removeState('userChosenMechanicalKeyboardVolume');
			$('#mechanicalKeyboardVolume').val(55);
			$('#mechanicalKeyboardVolumeValue').text('55%');
			mechanicalKeyboard?.setVolume(0.55);
		}

		if (selector().state.userChosenBreakReminders) {
			removeState('userChosenBreakReminders');
		}

		disableBreakReminders();
		notepad.breakReminders.prop('checked', editorConfig.defaultBreakReminders);

		removeState('userChosenAutoListContinuation');
		notepad.autoListContinuation.prop('checked', editorConfig.defaultAutoListContinuation);

		if (selector().state.userChosenExplodingEffect) {
			removeState('userChosenExplodingEffect');
			explodingEffectEnabled = editorConfig.defaultExplodingEffect;
			$('#explodingEffect').prop('checked', explodingEffectEnabled);
		}

		// Reset to device theme as default
		$('input[name="themes"][value="device"]').prop('checked', true);
		enableDeviceTheme(themeConfig);
	});

	if (navigator.share && window.self === window.top) {
		$('#shareNotesContainer').show();
	}

	notepad.shareNotes.click(function (e) {
		e.stopPropagation();
		const textToShare = note.value;
		shareNotes(textToShare);
	});

	const pipButton = document.getElementById('pip');
	let activePipWindow = null;

	function syncPictureInPictureTheme(pipWindow) {
		if (!pipWindow || !pipWindow.document.body) {
			return;
		}

		pipWindow.document.body.classList.toggle('dark', document.body.classList.contains('dark'));
	}

	// Only show the Picture-in-Picture 
	// button if the browser supports it
	if ('documentPictureInPicture' in window) {
		$('#pipContainer').show();

		pipButton.addEventListener('click', async () => {
			const appTextarea = document.getElementById("textareaContainer");

			// Open a Picture-in-Picture window.
			activePipWindow = await documentPictureInPicture.requestWindow({
				width: 350,
				height: 500,
			});
			const pipWindow = activePipWindow;

			[...document.styleSheets].forEach((styleSheet) => {
				try {
					const cssRules = [...styleSheet.cssRules].map((rule) => rule.cssText).join('');
					const style = document.createElement('style');

					style.textContent = cssRules;
					pipWindow.document.head.appendChild(style);
				} catch (e) {
					const link = document.createElement('link');

					link.rel = 'stylesheet';
					link.type = styleSheet.type;
					link.media = styleSheet.media;
					link.href = styleSheet.href;
					pipWindow.document.head.appendChild(link);
				}
			});

			syncPictureInPictureTheme(pipWindow);

			// Move the textarea to the Picture-in-Picture window.
			pipWindow.document.body.append(appTextarea);

			// Move the textarea back when the Picture-in-Picture window closes.
			pipWindow.addEventListener("pagehide", (event) => {
				const mainContainer = document.querySelector("#mainContainer");
				const textareaContainer = event.target.querySelector("#textareaContainer");
				const overlay = document.querySelector(".overlay");
				mainContainer.append(textareaContainer);
				mainContainer.classList.remove("pip");
				activePipWindow = null;

				overlay.style.display = "none";
				overlay.style.pointerEvents = "none";
			});
		});

		documentPictureInPicture.addEventListener("enter", (event) => {
			const playerContainer = document.querySelector("#mainContainer");
			const textareaContainer = document.querySelector("#textareaContainer");
			const overlay = document.querySelector(".overlay");

			playerContainer.classList.add("pip");
			overlay.style.display = "block";
			overlay.style.pointerEvents = "all";
			
			// Stop the writing timer 
			// if it is running (js/timer.js)
			if (timerConfig.timer) {
				stopTimer();
			}

			syncPictureInPictureTheme(activePipWindow);
		});
	}

	// This changes the application's theme when 
	// user toggles device's theme preference
	window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
		if (state.mode && state.mode === 'device') {
			enableDeviceTheme(themeConfig);
		}
		syncPictureInPictureTheme(activePipWindow);
	});

	// This hides the install app button 
	// if the app is already installed
	if (getPWADisplayMode() === 'standalone') {
		notepad.installApp.hide();
	}

	window.matchMedia('(display-mode: standalone)').addEventListener('change', ({ matches }) => {
		if (matches) {
			notepad.installApp.hide();
		} else {
			notepad.installApp.show();
		}
	});

	// This listens for keyboard shortcuts
	document.onkeydown = function (event) {
		event = event || window.event;

		if (event.key === 'Escape') {
			$('.modal').modal('hide');
			$('#iconDropdown').removeClass('show');
			$('#moreToolsDropdown').removeClass('show');
			turnOffFocusMode(notepad);
		}

		if ((event.ctrlKey || event.metaKey) && event.code === 'KeyS') {
			event.preventDefault();
			promptForDownloadFileName('txt', 'plain text').then(fileNameToSaveAs => {
				if (fileNameToSaveAs) {
					saveTextAsFile(note.value, fileNameToSaveAs);
				}
			});
		}

		if (event.altKey && event.code === 'KeyS') {
			exportNotesAsPDF(note.value, getPdfFileName());
			event.preventDefault();
		}

		if ((event.ctrlKey || event.metaKey) && event.code === 'Comma') {
			event.preventDefault();

			if (notepad.preferencesModal.hasClass('in'))
				return;

			$('.modal').modal('hide');
			notepad.preferencesModal.modal('show');
		}

		if ((event.ctrlKey || event.metaKey) && event.code === 'KeyK') {
			event.preventDefault();

			if (notepad.keyboardShortcutsModal.hasClass('in'))
				return;

			$('.modal').modal('hide');
			notepad.keyboardShortcutsModal.modal('show');
		}

		if ((event.ctrlKey || event.metaKey) && event.shiftKey && event.code === 'KeyO') {
			event.preventDefault();

			if (notepad.unicodePickerModal.hasClass('in'))
				return;

			$('.modal').modal('hide');
			notepad.unicodePickerModal.modal('show');
		}

		if (event.altKey && event.code === 'KeyC') {
			event.preventDefault();
			copyNotesToClipboard(notepad.note.val());
		}

		if (
			(event.ctrlKey && event.shiftKey && event.code === 'Delete') 
			|| (event.metaKey && event.shiftKey && event.code === 'Backspace')
		) {
			event.preventDefault();
			deleteNotes();
		}

		if (event.altKey && event.code === 'KeyF') {
			event.preventDefault();

			toggleFocusMode(notepad);
		}
	};

	// Font selection handler
	const fontSelect = document.getElementById('font');
	
	// Check for legacy font preferences and migrate them to the new system
	function migrateLegacyFontPrefs() {
		const dyslexicFont = localStorage.getItem('dyslexicFont') === 'true';
		const monospacedFont = localStorage.getItem('monospaced') === 'true';
		const serifFont = localStorage.getItem('serifFont') === 'true';
		
		if (dyslexicFont) {
			localStorage.setItem('selectedFont', 'dyslexic');
		} else if (monospacedFont) {
			localStorage.setItem('selectedFont', 'monospaced');
		} else if (serifFont) {
			localStorage.setItem('selectedFont', 'serif');
		} else {
			localStorage.setItem('selectedFont', 'default');
		}
		
		// Clear old preferences
		localStorage.removeItem('dyslexicFont');
		localStorage.removeItem('monospaced');
		localStorage.removeItem('serifFont');
	}
	
	// Apply font based on selection
	function applyFont(fontType) {
		// Remove all font classes first
		notepad.note.removeClass('dyslexic monospaced serif handwritten humanist pixel typewriter crayon');
		
		// Add the selected font class
		switch(fontType) {
			case 'dyslexic':
				notepad.note.addClass('dyslexic');
				break;
			case 'monospaced':
				notepad.note.addClass('monospaced');
				break;
			case 'serif':
				notepad.note.addClass('serif');
				break;
			case 'handwritten':
				notepad.note.addClass('handwritten');
				break;
			case 'humanist':
				notepad.note.addClass('humanist');
				break;
			case 'pixel':
				notepad.note.addClass('pixel');
				break;
			case 'typewriter':
				notepad.note.addClass('typewriter');
				break;
			case 'crayon':
				notepad.note.addClass('crayon');
				break;
			// 'default' case doesn't need any class
		}
	}
	
	// Initialize font selection
	function initFontSelection() {
		// Migrate legacy preferences if needed
		if (localStorage.getItem('dyslexicFont') !== null || 
			localStorage.getItem('monospaced') !== null || 
			localStorage.getItem('serifFont') !== null) {
			migrateLegacyFontPrefs();
		}
		
		// Get the selected font or default to 'default'
		const selectedFont = localStorage.getItem('selectedFont') || 'default';
		
		// Set the dropdown value
		fontSelect.value = selectedFont;
		
		// Apply the font
		applyFont(selectedFont);
	}
	
	// Handle font selection change
	fontSelect.addEventListener('change', (e) => {
		const selectedFont = e.target.value;
		localStorage.setItem('selectedFont', selectedFont);
		applyFont(selectedFont);
	});
	
	// Initialize font selection on page load
	initFontSelection();
});

document.addEventListener("fullscreenchange", function () {
	if (!document.fullscreenElement) {
		$('#arrowPointsIn').hide();
		$('#arrowPointsOut').show();
	}
});

// Registering ServiceWorker
if ('serviceWorker' in navigator) {
	navigator.serviceWorker.register('sw.js').then(function (registration) {
		console.log('ServiceWorker registration successful with scope: ', registration.scope);
	}).catch(function (err) {
		console.log('ServiceWorker registration failed: ', err);
	});
}

let deferredPrompt;
let installSource;

window.addEventListener('beforeinstallprompt', (e) => {
	selector().notepad.installAppButtonContainer.show();
	deferredPrompt = e;
	installSource = 'nativeInstallCard';

	e.userChoice.then(function (choiceResult) {
		if (choiceResult.outcome === 'accepted') {
			deferredPrompt = null;
		}

		ga('send', {
			hitType: 'event',
			eventCategory: 'pwa-install',
			eventAction: 'native-installation-card-prompted',
			eventLabel: installSource,
			eventValue: choiceResult.outcome === 'accepted' ? 1 : 0
		});
	});
});

const installApp = document.getElementById('installApp');

installApp.addEventListener('click', async () => {
	installSource = 'customInstallationButton';

	if (deferredPrompt !== null) {
		deferredPrompt.prompt();
		const { outcome } = await deferredPrompt.userChoice;
		if (outcome === 'accepted') {
			deferredPrompt = null;
		}

		ga('send', {
			hitType: 'event',
			eventCategory: 'pwa-install',
			eventAction: 'custom-installation-button-clicked',
			eventLabel: installSource,
			eventValue: outcome === 'accepted' ? 1 : 0
		});
	} else {
		showToast('Notepad is already installed.')
	}
});

window.addEventListener('appinstalled', () => {
	deferredPrompt = null;

	const source = installSource || 'browser';

	ga('send', 'event', 'pwa-install', 'installed', source);
});
