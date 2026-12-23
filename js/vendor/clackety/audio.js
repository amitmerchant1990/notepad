import { catalog } from './catalog.js';
export const switches = Object.freeze(Object.keys(catalog));
function decodeBase64(data) {
    const bytes = Uint8Array;
    if (bytes.fromBase64)
        return bytes.fromBase64(data).buffer;
    const raw = atob(data);
    const result = new Uint8Array(raw.length);
    for (let i = 0; i < raw.length; i++)
        result[i] = raw.charCodeAt(i);
    return result.buffer;
}
async function builtin(context, name) {
    if (!Object.hasOwn(catalog, name))
        throw new RangeError('Unknown keyboard switch: ' + name);
    const { data, keys } = (await catalog[name]()).default;
    const buffer = await context.decodeAudioData(decodeBase64(data));
    // Untagged LAME frames have 576 encoder + 529 decoder delay samples.
    // Store seconds so resampling to the output device doesn't change boundaries.
    function clip([start, length]) {
        return { buffer, offset: (start + 1105) / 44100, duration: length / 44100 };
    }
    const pack = new Map();
    for (const [key, samples] of Object.entries(keys)) {
        pack.set(key, { down: samples.down.map(clip), up: samples.up?.map(clip) });
    }
    return pack;
}
async function decode(context, url) {
    const response = await fetch(url);
    if (!response.ok)
        throw new Error('Cannot load sample (HTTP ' + response.status + ')');
    return { buffer: await context.decodeAudioData(await response.arrayBuffer()), offset: 0 };
}
// Keep only the two most recently selected built-ins for fast A/B switching.
const recent = new WeakMap();
export async function load(context, selection) {
    if (typeof selection === 'string') {
        let packs = recent.get(context);
        if (!packs)
            recent.set(context, packs = new Map());
        const request = packs.get(selection) ?? builtin(context, selection);
        packs.delete(selection);
        packs.set(selection, request);
        if (packs.size > 2)
            packs.delete(packs.keys().next().value);
        try {
            return await request;
        }
        catch (error) {
            if (packs.get(selection) === request)
                packs.delete(selection);
            throw error;
        }
    }
    const pack = selection;
    if (!pack?.default?.down?.length)
        throw new TypeError('Expected default.down samples');
    const cache = new Map();
    function sample(url) {
        let buffer = cache.get(url);
        if (!buffer) {
            buffer = decode(context, url);
            cache.set(url, buffer);
        }
        return buffer;
    }
    const entries = await Promise.all(Object.entries(pack).map(async ([code, sounds]) => {
        const [down, up] = await Promise.all([
            Promise.all(sounds.down.map(sample)),
            Promise.all((sounds.up ?? []).map(sample)),
        ]);
        return [code, { down, up }];
    }));
    return new Map(entries);
}
const rows = ['1234567890', 'QWERTYUIOP', 'ASDFGHJKL', 'ZXCVBNM'];
const positions = new Map([['Enter', 1], ['Backspace', 1], ['Tab', -1]]);
for (const row of rows) {
    Array.from(row).forEach((key, i) => {
        positions.set((row === rows[0] ? 'Digit' : 'Key') + key, (2 * i - row.length + 1) / 10);
    });
}
export function createPlayer(output, pitch, stereo) {
    const context = output.context;
    const release = context.createGain();
    release.gain.value = 0.75;
    release.connect(output);
    // The keyboard has a small fixed set of pan positions. Reuse the routing
    // across overlapping notes, keeping the quieter releases on their own bus.
    const routes = { down: new Map(), up: new Map() };
    function setStereo(width) {
        if (width === stereo)
            return;
        stereo = width;
        // Update ringing notes too, even if there are no more keystrokes.
        for (const bus of [routes.down, routes.up]) {
            for (const [position, panner] of bus)
                panner.pan.value = stereo ? position * stereo : 0;
        }
    }
    function play(pack, code, phase) {
        const key = code === 'NumpadEnter' ? 'Enter' : code;
        const sounds = (pack.get(code) ?? pack.get(key) ?? pack.get('default'))?.[phase];
        if (!sounds?.length)
            return false;
        const clip = sounds[Math.floor(Math.random() * sounds.length)];
        const source = context.createBufferSource();
        source.buffer = clip.buffer;
        source.playbackRate.value = 1 + (Math.random() * 2 - 1) * pitch;
        const destination = phase === 'down' ? output : release;
        const position = stereo && positions.get(key);
        if (position) {
            let panner = routes[phase].get(position);
            if (!panner) {
                panner = context.createStereoPanner();
                panner.pan.value = position * stereo;
                panner.connect(destination);
                routes[phase].set(position, panner);
            }
            source.connect(panner);
        }
        else {
            source.connect(destination);
        }
        source.start(0, clip.offset, clip.duration);
        return true;
    }
    return { play, setStereo };
}
