{
  (function () {
    const d = document,
      ld = d.getElementById("ld"),
      root = d.documentElement;
    if (matchMedia("(prefers-reduced-motion:reduce)").matches) {
      ld.remove();
      return;
    }
    d.body.classList.add("loading");
    root.style.overflow = "hidden";
    scrollTo(0, 0);
    const done = () => {
      ld.remove();
      root.style.overflow = "";
      d.body.classList.remove("loading");
    };
    let t0;
    function step(t) {
      t0 = t0 || t;
      const p = Math.min((t - t0) / 2200, 1),
        e = 1 - Math.pow(1 - p, 2);
      d.getElementById("fill").style.transform = "scaleX(" + e + ")";
      d.getElementById("pc").textContent = Math.round(e * 100) + "%";
      if (p < 1) return requestAnimationFrame(step);
      zoom();
    }
    async function zoom() {
      try {
        const lap = d.getElementById("lap"),
          s = d.getElementById("scr").getBoundingClientRect(),
          l = lap.getBoundingClientRect();
        const cx = s.x + s.width / 2,
          cy = s.y + s.height / 2,
          k = Math.max(innerWidth / (s.width - 24), innerHeight / (s.height - 24)) * 1.1;
        lap.style.transformOrigin = cx - l.x + "px " + (cy - l.y) + "px";
        d.getElementById("in").animate([{ opacity: 1 }, { opacity: 0 }], {
          duration: 400,
          fill: "forwards",
        });
        await lap.animate(
          [
            { transform: "none" },
            {
              transform: `translate(${innerWidth / 2 - cx}px,${innerHeight / 2 - cy}px) scale(${k})`,
            },
          ],
          { duration: 1200, easing: "cubic-bezier(.7,0,.3,1)", fill: "forwards" },
        ).finished;
        d.body.classList.remove("loading");
        await ld.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 450, fill: "forwards" })
          .finished;
      } finally {
        done();
      }
    }
    requestAnimationFrame(step);
  })();
}

{
  addEventListener("pointermove", (e) => {
    const s = document.getElementById("sk").style;
    s.setProperty("--mx", e.clientX / innerWidth - 0.5);
    s.setProperty("--my", e.clientY / innerHeight - 0.5);
  });
}

{
  (function () {
    const ps = [...document.querySelectorAll(".lit")];
    ps.forEach(
      (p) =>
        (p.innerHTML = p.textContent
          .split(" ")
          .map((w) => "<span>" + w + "</span>")
          .join(" ")),
    );
    function lit() {
      ps.forEach((p) => {
        const r = p.getBoundingClientRect(),
          k = (innerHeight * 0.88 - r.top) / (r.height + innerHeight * 0.25),
          s = p.children;
        for (let i = 0; i < s.length; i++) s[i].classList.toggle("on", i < k * s.length);
      });
    }
    addEventListener("scroll", lit, { passive: true });
    lit();
  })();
}

{
  (function () {
    const a = [...document.querySelectorAll(".pj")];
    if (matchMedia("(prefers-reduced-motion:reduce)").matches) return;
    const c = (v) => Math.max(0, Math.min(1, v));
    function run() {
      const H = innerHeight;
      a.forEach((el, i) => {
        const r = el.getBoundingClientRect(),
          inn = c((H - r.top) / (H * 0.75)),
          nx = a[i + 1],
          out = nx ? c((H - nx.getBoundingClientRect().top) / (H - 90)) : 0;
        const pc = el.firstElementChild;
        pc.style.transform = `translateY(${(1 - inn) * 80}px) rotateX(${(1 - inn) * 18}deg) scale(${(0.9 + inn * 0.1) * (1 - out * 0.08)})`;
        pc.style.filter = `brightness(${1 - out * 0.55})`;
        pc.querySelector("img").style.transform = `scale(${1.25 - inn * 0.25})`;
      });
    }
    addEventListener("scroll", run, { passive: true });
    addEventListener("resize", run);
    run();
  })();
}

{
  document.getElementById("cf").addEventListener("submit", (e) => {
    e.preventDefault();
    const d = new FormData(e.target);
    location.href =
      "mailto:your@email.com?subject=" +
      encodeURIComponent("Portfolio message from " + d.get("n")) +
      "&body=" +
      encodeURIComponent(d.get("m") + "\n\nReply to: " + d.get("e"));
  });
}

{
  (function () {
    const s = [
      "Web Development",
      "Video Editing",
      "UI/UX Design",
      "Motion Graphics",
      "Responsive Design",
      "API Integration",
      "Git & GitHub",
      "SEO Basics",
    ];
    const g = document.createElement("span");
    g.className = "g";
    s.concat(s).forEach((t) => {
      [t, "</>"].forEach((x) => {
        const e = document.createElement("span");
        e.textContent = x;
        g.appendChild(e);
      });
    });
    document.getElementById("tk").append(g, g.cloneNode(true));
  })();
}

{
  document.querySelectorAll("h1,h2").forEach((h) => {
    h.innerHTML = h.textContent
      .split(" ")
      .map(
        (t, i) =>
          `<span class="w"><span style="transition-delay:${i * 0.12}s">${t.replace(/</g, "&lt;")}</span></span>`,
      )
      .join(" ");
  });
  const o = new IntersectionObserver(
    (es) => es.forEach((e) => e.target.classList.toggle("in", e.isIntersecting)),
    { threshold: 0.15 },
  );
  document.querySelectorAll(".up").forEach((e) => o.observe(e));
}

{
  const calm2 = matchMedia("(prefers-reduced-motion:reduce)").matches;
  const L = window.Lenis && !calm2 ? new Lenis({ lerp: 0.08, anchors: true }) : null;
  const av = document.getElementById("av"),
    ir = av.querySelectorAll(".iris");
  let tx = 0,
    ty = 0,
    x = 0,
    y = 0;
  addEventListener("pointermove", (e) => {
    const r = av.getBoundingClientRect(),
      dx = e.clientX - (r.x + r.width * 0.5),
      dy = e.clientY - (r.y + r.height * 0.26),
      d = Math.hypot(dx, dy) || 1,
      k = Math.min(d / 250, 1);
    tx = (dx / d) * k * 5;
    ty = (dy / d) * k * 2.5;
  });
  (function loop(t) {
    L && L.raf(t);
    x += (tx - x) * 0.09;
    y += (ty - y) * 0.09;
    ir.forEach((i) => i.setAttribute("transform", `translate(${x} ${y})`));
    requestAnimationFrame(loop);
  })(0);
  const sk = [
    ["Web Developer", "HTML, CSS and JavaScript"],
    ["UI/UX Designer", "Layouts people enjoy using"],
    ["Video Editor", "Clean cuts, good pacing"],
    ["System Design", "Planning how parts fit"],
  ];
  let n = 0,
    busy = false;
  const pg = document.getElementById("page");
  (document.getElementById("book") || {}).onclick = async () => {
    if (busy) return;
    busy = true;
    const o = { duration: calm2 ? 1 : 380, fill: "forwards" };
    await pg.animate([{ transform: "rotateX(0)" }, { transform: "rotateX(-92deg)" }], {
      ...o,
      easing: "cubic-bezier(.5,0,.9,.4)",
    }).finished;
    n = (n + 1) % sk.length;
    pg.querySelector("b").textContent = sk[n][0];
    pg.querySelector("em").textContent = sk[n][1];
    await pg.animate([{ transform: "rotateX(92deg)" }, { transform: "rotateX(0)" }], {
      ...o,
      duration: calm2 ? 1 : 600,
      easing: "cubic-bezier(.16,1,.3,1)",
    }).finished;
    busy = false;
  };
}

{
  (function () {
    const calm = matchMedia("(prefers-reduced-motion:reduce)").matches;
    let mx = 0,
      my = 0,
      ex = 0,
      ey = 0;
    const bi = document.querySelectorAll(".bi"),
      box = document.querySelector(".eyebox");
    addEventListener("pointermove", (e) => {
      mx = e.clientX / innerWidth - 0.5;
      my = e.clientY / innerHeight - 0.5;
      const r = box.getBoundingClientRect(),
        dx = e.clientX - (r.x + r.width / 2),
        dy = e.clientY - (r.y + r.height * 0.55),
        d = Math.hypot(dx, dy) || 1,
        k = Math.min(d / 300, 1);
      ex = (dx / d) * k * 24;
      ey = (dy / d) * k * 9;
    });
    let x = 0,
      y = 0;
    (function eye() {
      x += (ex - x) * 0.1;
      y += (ey - y) * 0.1;
      bi.forEach((i) => i.setAttribute("transform", `translate(${x} ${y})`));
      requestAnimationFrame(eye);
    })();
    if (window.gsap && window.ScrollTrigger && !calm) {
      gsap.registerPlugin(ScrollTrigger);
      gsap.to("#prog", {
        scaleX: 1,
        ease: "none",
        scrollTrigger: { start: 0, end: "max", scrub: 0.4 },
      });
      gsap.fromTo(
        ".eyebox",
        { clipPath: "inset(48% 20% 48% 20%)", scale: 1.25 },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          scale: 1,
          ease: "none",
          scrollTrigger: { trigger: ".eyebox", start: "top 90%", end: "center 55%", scrub: 1 },
        },
      );
      gsap.utils
        .toArray(".slide")
        .forEach((s) =>
          gsap.fromTo(
            s,
            { xPercent: -s.dataset.x },
            {
              xPercent: +s.dataset.x,
              ease: "none",
              scrollTrigger: { trigger: "#eyes", start: "top bottom", end: "bottom top", scrub: 1 },
            },
          ),
        );
      gsap.to("#av", {
        scale: 1.12,
        ease: "none",
        scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 1 },
      });
      const t = document.querySelector(".hero h1");
      ScrollTrigger.create({
        trigger: ".hero",
        start: "top top",
        end: "bottom top",
        onUpdate: (s) => (t.style.translate = "0 " + s.progress * 130 + "px"),
      });
      addEventListener("load", () => ScrollTrigger.refresh());
    }
    if (window.THREE && !calm) {
      try {
        const r = new THREE.WebGLRenderer({
          canvas: document.getElementById("gl"),
          alpha: true,
          antialias: true,
        });
        r.setPixelRatio(Math.min(devicePixelRatio, 1.5));
        const sc = new THREE.Scene(),
          cam = new THREE.PerspectiveCamera(60, 1, 0.1, 100);
        cam.position.z = 14;
        const n = 600,
          p = new Float32Array(n * 3);
        for (let i = 0; i < p.length; i++) p[i] = (Math.random() - 0.5) * 34;
        const g = new THREE.BufferGeometry();
        g.setAttribute("position", new THREE.BufferAttribute(p, 3));
        const pts = new THREE.Points(
          g,
          new THREE.PointsMaterial({
            color: 0xc6ff3d,
            size: 0.06,
            transparent: true,
            opacity: 0.7,
          }),
        );
        sc.add(pts);
        const shapes = [
          new THREE.IcosahedronGeometry(1.6, 0),
          new THREE.TorusGeometry(1.2, 0.35, 8, 24),
          new THREE.OctahedronGeometry(1.3),
        ].map((geo, i) => {
          const m = new THREE.Mesh(
            geo,
            new THREE.MeshBasicMaterial({
              color: 0xc6ff3d,
              wireframe: true,
              transparent: true,
              opacity: 0.16,
            }),
          );
          m.position.set([-9, 9, -7][i], [4, -2, -5][i], -2);
          sc.add(m);
          return m;
        });
        const size = () => {
          r.setSize(innerWidth, innerHeight, false);
          cam.aspect = innerWidth / innerHeight;
          cam.updateProjectionMatrix();
        };
        addEventListener("resize", size);
        size();
        (function draw(t) {
          const s = scrollY * 0.0004;
          pts.rotation.y = t * 0.00003 + s;
          pts.rotation.x = s * 0.5;
          shapes.forEach((m, i) => {
            m.rotation.x = t * 0.0002 + s * 2;
            m.rotation.y = t * 0.0003 + i;
            m.position.y = [4, -2, -5][i] + Math.sin(t * 0.001 + i) * 0.6;
          });
          cam.position.x += (mx * 2 - cam.position.x) * 0.04;
          cam.position.y += (-my * 2 - cam.position.y) * 0.04;
          cam.lookAt(0, 0, 0);
          r.render(sc, cam);
          requestAnimationFrame(draw);
        })(0);
      } catch (err) {}
    }
  })();
}
