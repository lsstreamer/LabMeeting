// Follow the two fitting passes and the video step in Figure 2.
(() => {
  const steps = document.querySelectorAll('[data-fit]');
  const regions = document.querySelectorAll('[data-region]');
  function highlight(step) {
    steps.forEach(button => button.setAttribute('aria-pressed', String(button === step)));
    regions.forEach(region => region.classList.toggle('selected', region.dataset.region === step.dataset.fit));
  }
  steps.forEach(step => step.addEventListener('click', () => highlight(step)));
  highlight(steps[0]);
})();

// Interactive comparison of Table 3.
(() => {
  const $ = selector => document.querySelector(selector);
  // Values in the source table, ordered by 45° increments from the front.
  const ltx = [.0083,.1683,.2455,.1816,.1636,.2352,.2514,.1473];
  const ours = [.0184,.1593,.2219,.1786,.1191,.1975,.2229,.1314];
  const buttons = Array.from(document.querySelectorAll('[data-angle]'));
  function compare(i) {
    buttons.forEach((button,k) => button.setAttribute('aria-pressed',String(k===i)));
    const gap = ours[i]-ltx[i];
    $('#measure').textContent = i*45+'°　 LTX '+ltx[i].toFixed(4)+'　 本文 '+ours[i].toFixed(4);
    $('#reading').textContent = '本文方法的感知距离比 LTX '+(gap>0?'高':'低')+' '+Math.abs(gap).toFixed(4)+'。'+
      (i===6?'这是本文方法误差最大的视角。':i===0?'这是唯一的输入视角。':i===4?'背面误差小于两个侧面。':'');
  }
  buttons.forEach((button,i)=>button.addEventListener('click',()=>compare(i)));
  compare(6);
})();

// Stage II. Isolate the base and one learned stroke on the same surface.
(() => {
  const get = id => document.getElementById(id);
  const diagram = document.querySelector('.layer-map');
  const buttons = diagram.querySelectorAll('[data-part]');
  const labels = {
    base: '基础四层给出底色。第一阶段结束时，外三层仍然透明。',
    stroke: '只看一处笔触的贡献。橙色高斯来自不同的空间层，空心处透明。',
    both: '青色表示基础外观，橙色表示参与笔触的外层高斯。'
  };
  // The active sites illustrate a short stroke crossing three depth offsets.
  const sites = [[3,4],[2,3,4,5],[1,2,3]];
  diagram.querySelectorAll('.outer').forEach((row,i) => {
    row.querySelectorAll('ellipse').forEach((node,j) => {
      if (sites[i].includes(j)) node.classList.add('pigment');
    });
  });
  function select(part) {
    diagram.dataset.show = part;
    buttons.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.part === part)));
    get('layer-key').textContent = labels[part];
  }
  buttons.forEach(b => b.addEventListener('click', () => select(b.dataset.part)));
  select('both');
})();
