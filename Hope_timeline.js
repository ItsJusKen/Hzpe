 // Edit this array with your own milestones
  const stages = [
    { title: "First Stream", desc: "Lowkey missed this 28 Aug, 2025" },
    { title: "First Sub", desc: "Don't know the date sorry" },
    { title: "@ItsJusKen joined the party", desc: "You're so luck he did Dec 18, 2025" },
    { title: "@scheese joined the party", desc: "You're also lucky he did Dec 20, 2025" },
    { title: "Twitch Affiliate", desc: "Finally got monetized 28 Dec, 2025 (Estimate)" },
    { title: "400 Followers :O", desc: "28 Jun, 2026 (Estimate)" },
    { title: "Coming Soon", desc: "Hope i can actually expand this" }
  ];
 
  let current = 0; // how many branches are grown (0 = none)
 
  const svg = document.getElementById('treeSvg');
  const group = document.getElementById('branchesGroup');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const counter = document.getElementById('counter');
 
  const trunkLeft = 20;
  const trunkRight = 780;
  const trunkY = 160;
  const spacing = (trunkRight - trunkLeft) / (stages.length + 0.5);
 
  // build all branch elements up front (hidden), reveal on click
  const branchEls = stages.map((stage, i) => {
    const x = trunkLeft + spacing * (i + 1);
    const goesUp = i % 2 === 0; // alternate top/bottom
    const endY = goesUp ? trunkY - 95 : trunkY + 95;
    const midY = trunkY + (goesUp ? -45 : 45);
 
    const ns = "http://www.w3.org/2000/svg";
 
    const path = document.createElementNS(ns, "path");
    path.setAttribute("class", "branch-line");
    path.setAttribute("d", `M ${x} ${trunkY} Q ${x} ${midY} ${x} ${endY}`);
    path.setAttribute("pathLength", "120");
 
    const node = document.createElementNS(ns, "circle");
    node.setAttribute("class", "node");
    node.setAttribute("cx", x);
    node.setAttribute("cy", endY);
    node.setAttribute("r", "7");
 
    const label = document.createElementNS(ns, "g");
    label.setAttribute("class", "branch-label");
    const labelY = goesUp ? endY - 35 : endY + 30;
    label.setAttribute("transform", `translate(${x}, ${labelY})`);
    label.setAttribute("text-anchor", "middle");
 
    const title = document.createElementNS(ns, "text");
    title.setAttribute("class", "title");
    title.setAttribute("text-anchor", "middle");
    title.textContent = stage.title;
 
    const desc = document.createElementNS(ns, "text");
    desc.setAttribute("class", "desc");
    desc.setAttribute("text-anchor", "middle");
    desc.setAttribute("y", "15");
    desc.textContent = stage.desc;

    label.appendChild(title);
    label.appendChild(desc);
 
    group.appendChild(path);
    group.appendChild(node);
    group.appendChild(label);
 
    return { path, node, label };
  });
 
  function render(){
    branchEls.forEach((el, i) => {
      const grown = i < current;
      el.path.classList.toggle('grown', grown);
      el.node.classList.toggle('grown', grown);
      el.label.classList.toggle('grown', grown);
    });
    counter.textContent = `${current} / ${stages.length}`;
    prevBtn.disabled = current === 0;
    nextBtn.disabled = current === stages.length;
  }
 
  prevBtn.addEventListener('click', () => {
    if (current > 0){ current--; render(); }
  });
  nextBtn.addEventListener('click', () => {
    if (current < stages.length){ current++; render(); }
  });
 
  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') nextBtn.click();
    if (e.key === 'ArrowLeft') prevBtn.click();
  });
 
  render();