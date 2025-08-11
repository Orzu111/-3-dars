"use strict";

let tasks = [], sekund = 0, timer = null;

function addTask() {
    let t = prompt("Vazifa:");
    if (t) tasks.push({ name: t, done: false }), draw();
}

function draw(filter = 'all') {
    let ul = document.getElementById('list');
    ul.innerHTML = '';
    tasks.filter(t => filter == 'all' || (filter == 'done' ? t.done : !t.done))
        .forEach((t, i) => {
            let li = document.createElement('li');
            li.textContent = t.name;
            if (t.done) li.className = 'done';
            li.onclick = () => { t.done = !t.done; draw(filter) };
            let del = document.createElement('button');
            del.textContent = '❌';
            del.onclick = e => { e.stopPropagation(); tasks.splice(i, 1); draw(filter) };
            li.appendChild(del);
            ul.appendChild(li);
        });
    let d = tasks.filter(t => t.done).length;
    document.getElementById('counter').textContent = `Bajarilgan:${d} | Bajarilmagan:${tasks.length - d}`;
}

function filterList(f) { draw(f); }

function updateTime() {
    let m = Math.floor(sekund / 60), s = sekund % 60;
    document.getElementById('time').textContent = `${m}:${s}`;
}
function start() { if (!timer) timer = setInterval(() => { sekund++; updateTime(); }, 1000); }
function stop() { clearInterval(timer); timer = null; }
function reset() { stop(); sekund = 0; updateTime(); }