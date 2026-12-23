import { createPlayer, load } from './audio.js';
export { switches } from './audio.js';
function level(name, value) {
    if (!Number.isFinite(value) || value < 0 || value > 1) {
        throw new RangeError(name + ' must be between 0 and 1');
    }
    return value;
}
export function clackety(options = {}) {
    const pitch = level('pitch', options.pitch ?? 0.01);
    let stereo = level('stereo', options.stereo ?? 0);
    let volume = level('volume', options.volume ?? 0.5);
    let selection = options.switch ?? 'everglide-oreo';
    let context;
    let output;
    let player;
    let pack;
    let active;
    let pending;
    let listeners;
    let destroyed = false;
    const pressed = new Map();
    const resuming = new Map();
    function connect(ctx) {
        output = ctx.createGain();
        output.gain.value = volume;
        output.connect(ctx.destination);
        player = createPlayer(output, pitch, stereo);
    }
    function audio() {
        if (destroyed)
            throw new Error('Keyboard has been destroyed');
        if (!context) {
            context = new AudioContext({ latencyHint: 'interactive' });
            connect(context);
        }
        return context;
    }
    async function preload() {
        const ctx = audio();
        if (!pending) {
            const request = load(ctx, selection).then(result => {
                if (pending === request) {
                    pack = result;
                    active = request;
                }
            }).catch(error => {
                if (pending === request) {
                    pending = undefined;
                    if (!pack)
                        disable();
                }
                throw error;
            });
            pending = request;
        }
        return pending;
    }
    function unlock() {
        if (player && context && context.state !== 'running' && context.state !== 'closed') {
            void context.resume().catch(() => { });
        }
    }
    function clear() {
        pressed.clear();
        resuming.clear();
    }
    function press(code) {
        if (pack && player?.play(pack, code, 'down'))
            pressed.set(code, pack);
    }
    function onKey(event) {
        const { code, repeat, isComposing } = event;
        if (!player)
            return;
        if (event.type === 'keydown') {
            if (!code || repeat || isComposing || pressed.has(code) || resuming.has(code))
                return;
            if (context?.state === 'running') {
                press(code);
            }
            else if (context?.state === 'suspended') {
                const request = context.resume();
                resuming.set(code, request);
                void request.then(() => {
                    if (resuming.get(code) !== request)
                        return;
                    resuming.delete(code);
                    press(code);
                }, () => {
                    if (resuming.get(code) === request)
                        resuming.delete(code);
                });
            }
        }
        else {
            resuming.delete(code);
            const original = pressed.get(code);
            pressed.delete(code);
            if (original && !isComposing && context?.state === 'running')
                player?.play(original, code, 'up');
            // macOS can omit keyup events for shortcuts held with Command.
            if (code === 'MetaLeft' || code === 'MetaRight')
                clear();
        }
    }
    function disable() {
        listeners?.abort();
        listeners = undefined;
        clear();
    }
    return {
        get enabled() { return !!listeners; },
        preload,
        suspend() {
            if (!context || !player || destroyed)
                return;
            clear();
            // Disconnect ringing notes so their frozen tails cannot replay on wake.
            output?.disconnect();
            output = undefined;
            player = undefined;
            const ctx = context;
            void ctx.suspend().then(() => {
                // A quick return can precede completion of the suspend request.
                if (player && context === ctx)
                    unlock();
            }).catch(() => { });
        },
        resume() {
            if (!context || destroyed)
                return;
            if (!player)
                connect(context);
            unlock();
        },
        async enable() {
            const ctx = audio();
            // Outside a gesture, resume() can stay pending until the first user input.
            const resume = player && ctx.state === 'suspended' ? ctx.resume() : undefined;
            const ready = globalThis.navigator?.userActivation?.isActive ? resume : undefined;
            if (!ready)
                void resume?.catch(() => { });
            if (!listeners) {
                const target = options.target ?? document;
                listeners = new AbortController();
                const settings = { capture: true, signal: listeners.signal };
                target.addEventListener('keydown', onKey, settings);
                target.addEventListener('keyup', onKey, settings);
                target.addEventListener('pointerdown', unlock, settings);
                target.addEventListener('blur', clear, settings);
                document.defaultView?.addEventListener('blur', clear, settings);
                document.addEventListener('visibilitychange', clear, settings);
            }
            const session = listeners;
            await Promise.all([preload(), ready?.catch(error => {
                    if (listeners === session)
                        disable();
                    throw error;
                })]);
        },
        disable,
        async setSwitch(next) {
            if (selection !== next) {
                selection = next;
                pending = undefined;
            }
            return preload();
        },
        setStereo(width) {
            stereo = level('stereo', width);
            player?.setStereo(stereo);
        },
        setVolume(value) {
            volume = level('volume', value);
            if (output)
                output.gain.value = volume;
        },
        async play(code = 'Space', phase = 'down') {
            const ctx = audio();
            const current = player;
            if (!current)
                return;
            if (pack && pending && ctx.state === 'running' && active === pending) {
                current.play(pack, code, phase);
                return;
            }
            const ready = preload();
            const request = pending;
            await Promise.all([ready, ctx.state === 'suspended' && ctx.resume()]);
            if (current === player && request === pending && pack && ctx.state === 'running') {
                current.play(pack, code, phase);
            }
        },
        async destroy() {
            if (destroyed)
                return;
            destroyed = true;
            disable();
            pending = undefined;
            active = undefined;
            pack = undefined;
            player = undefined;
            output?.disconnect();
            await context?.close();
            context = undefined;
            output = undefined;
        },
    };
}
