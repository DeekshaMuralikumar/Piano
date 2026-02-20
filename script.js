const piano = document.getElementById('piano');

const notes = [
    { k: 'a', f: 'A.mp3', t: 'white' }, { k: 'w', f: 'W.mp3', t: 'black' },
    { k: 's', f: 'S.mp3', t: 'white' }, { k: 'e', f: 'E.mp3', t: 'black' },
    { k: 'd', f: 'D.mp3', t: 'white' }, { k: 'f', f: 'F.mp3', t: 'white' },
    { k: 't', f: 'T.mp3', t: 'black' }, { k: 'g', f: 'G.mp3', t: 'white' },
    { k: 'y', f: 'Y.mp3', t: 'black' }, { k: 'h', f: 'H.mp3', t: 'white' },
    { k: 'u', f: 'U.mp3', t: 'black' }, { k: 'j', f: 'J.mp3', t: 'white' },
    { k: 'k', f: 'K.mp3', t: 'white' }, { k: 'o', f: 'O.mp3', t: 'black' },
    { k: 'l', f: 'L.mp3', t: 'white' }, { k: 'p', f: 'P.mp3', t: 'black' },
    { k: ';', f: ';.mp3', t: 'white' }, { k: "'", f: "''.mp3", t: 'white' },
    { k: 'z', f: 'Z.mp3', t: 'white' }, { k: 'x', f: 'X.mp3', t: 'white' }
];

notes.forEach(note => {
    note.audio = new Audio(`asset/${note.f}`);
});

notes.forEach(note => {
    const div = document.createElement('div');
    div.className = note.t;
    div.innerHTML = note.k.toUpperCase();
    div.dataset.key = note.k;

    div.onmousedown = () => play(note);
    piano.appendChild(div);
});

function play(note) {
    const sound = note.audio.cloneNode(true);
    sound.play();

    const el = document.querySelector(`[data-key="${note.k}"]`);
    el.classList.add('active');
    setTimeout(() => el.classList.remove('active'), 150);
}

window.onkeydown = (e) => {
    if (e.repeat) return;
    const found = notes.find(n => n.k === e.key.toLowerCase());
    if (found) play(found);
};