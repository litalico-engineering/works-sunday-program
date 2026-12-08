// ワーク①②のタブ画面。
// 直リンク：work1.html#product / #relax / #outing、work2.html#company / #interview
// 必要なもの: prompt.js / common.js / interview.js

const WORKS = {
  work1: {
    heading: 'ワーク①　日常編',
    lead: 'テーマ①は全員で取り組みます。テーマ②は、リラックスかお出かけを選びましょう。早く終わったら、もう一方も試せます。',
    next: { href: 'work2.html', label: '次は ワーク②（就活編）へ →' },
    tabs: [
      { key: 'product', label: '🛒 テーマ① 優しく教えてもらう（全員）', blocks: [{
        title: '優しく教えてもらう',
        why: '掃除ロボットか電気ケトルから、気になるほうを1つ選びます。ログインが必要なページや、個人情報が表示されるページは使いません。',
        links: [
          { label: '掃除ロボット（ルンバ）の公式ページ', href: 'https://www.irobot-jp.com/roombacombo/2essentialrobot/index.html' },
          { label: '電気ケトル（ティファール）の公式ページ', href: 'https://www.t-fal.co.jp/kettle/products/cafe-lock-control-limited-set1000026/' }
        ],
        steps: [
          '「この例文をコピー」を押して、AIに貼る',
          '選んだページを開き、URLをコピー',
          '例文の【ページのURL】の所に貼る',
          'AIに送る'
        ],
        help: [
          'AIが「ページを読めません」と答えたら、ページの文章をコピーして、URLの代わりに貼ります。'
        ],
        text: 'あなたは、機械が苦手な人にも伝えるのが上手な説明役です。\n下のページの内容を、3つのポイントで、やさしい言葉で説明してください。\nわからない言葉があれば、かんたんに言いかえてください。\n書いていないことは「書かれていません」と答えてください。\n\n【ページのURL】\n（ここに、選んだ製品のURLを貼ります）',
        checks: ['ポイントは3つになっていますか', 'むずかしい言葉は、やさしくなっていますか', 'ページにないことを、勝手に足していませんか（公式ページで確かめましょう）']
      }] },
      { key: 'relax', label: '🌙 テーマ② リラックス（選ぶ）', blocks: [{
        title: 'リラックス方法を考えてもらう（練習用）',
        why: '練習用の例文です。実際の悩みは入力しなくて大丈夫です。気が進まないときは「お出かけ」を選んでください。',
        text: 'あなたは、やさしく話を聞いてくれる相談役です。\n家で5分でできる、かんたんな気分転換やリラックス方法を3つ教えてください。\nむずかしい言葉は使わないでください。',
        checks: ['言葉づかいは、読みやすいですか', 'やってみたいと思えますか', '「もっと短く」と頼むと、どう変わりますか']
      }] },
      { key: 'outing', label: '🚶 テーマ② お出かけ（選ぶ）', blocks: [{
        title: 'お出かけプランを考えてもらう',
        why: 'リラックス方法の代わりに選べます。',
        text: 'あなたは、やさしく案内してくれるプランナーです。\n休みの日に、1日でできる近場のお出かけプランを3つ考えてください。\nむずかしい言葉は使わないでください。',
        checks: ['言葉づかいは、読みやすいですか', 'やってみたいと思えますか', '「もっと短く」と頼むと、どう変わりますか']
      }] }
    ]
  },
  work2: {
    heading: 'ワーク②　就活編',
    lead: 'テーマ①→②の順に、全員で進めます。今日使ったお願いの文章は、明日からも使えます。',
    tabs: [
      { key: 'company', label: '🏢 テーマ① 会社の整理', blocks: [{
        title: '会社のホームページを整理してもらう',
        why: '気になる会社の公式ホームページのURLを使います。会社名は公式サイトに載っているものだけ入れ、応募の予定や選考の状況は書きません。',
        steps: [
          '例文の【会社名】を直して、「この例文をコピー」を押し、AIに貼る',
          '会社案内を開き、URLをコピー',
          '例文の【公式サイトのURL】の所に貼って、送る'
        ],
        help: [
          'URLを貼ってもAIが読み込めないときは、ページの文章をコピーして、URLの代わりに貼ります。'
        ],
        text: 'あなたは、キャリアアドバイザーです。\n下のURLは、【会社名】の公式サイトです。\n書いてあることだけをもとに、この会社の「強み」と「今後期待される事業」を、3つずつ箇条書きで教えてください。\n書いていないことは「書かれていません」と答えてください。\n\n【公式サイトのURL】\n（ここに、公式サイトのURLを貼ります）',
        checks: ['開いたページに書いてあることですか', '想像で答えていませんか', '公式サイトで、自分の目でも確かめましたか']
      }] },
      { key: 'interview', label: '🎤 テーマ② 面接練習', interview: true }
    ]
  }
};

function renderBlock(b) {
  const sec = el('section', 'example-grid');
  const left = el('div');
  const ta = el('textarea', 'text');
  ta.value = b.text;
  ta.rows = Math.min(10, b.text.split('\n').length + 1);
  ta.setAttribute('aria-label', b.title + 'の例文（書きかえできます）');
  const reset = el('button', 'ghost', '元の例文に戻す');
  reset.type = 'button';
  reset.addEventListener('click', () => { ta.value = b.text; });
  const actions = el('div', 'actions');
  actions.append(makeCopy(() => ta.value, 'この例文をコピー'), reset);
  left.append(el('h3', '', b.title), el('p', 'edit-note', '例文は書きかえできます。【　】や（　）の部分は、自分の内容に入れかえてください。'), ta, actions);
  const right = el('div');
  right.append(el('p', 'why', b.why));
  if (b.links) {
    right.append(el('p', 'check-cap', '開くページ（どちらか1つ）'));
    const ul = el('ul', 'checks');
    b.links.forEach(l => {
      const a = el('a', '', l.label);
      a.href = l.href; a.target = '_blank'; a.rel = 'noopener';
      ul.appendChild(el('li', '', '')).appendChild(a);
    });
    right.appendChild(ul);
  }
  if (b.steps) {
    right.append(el('p', 'check-cap', 'やり方'));
    const ol = el('ol', 'checks');
    b.steps.forEach(c => ol.appendChild(el('li', '', c)));
    right.appendChild(ol);
  }
  if (b.help && b.help.length) {
    const det = el('details', 'check-fold');
    det.append(el('summary', '', '困ったとき・迷ったとき'));
    const ul = el('ul', 'checks');
    b.help.forEach(c => ul.appendChild(el('li', '', c)));
    det.appendChild(ul);
    right.appendChild(det);
  }
  if (b.checks.length) {
    // 確かめるポイントは、スライドでも説明するので折りたたんでおく
    const det = el('details', 'check-fold');
    det.append(el('summary', '', '確かめるポイント'));
    const ul = el('ul', 'checks');
    b.checks.forEach(c => ul.appendChild(el('li', '', c)));
    det.appendChild(ul);
    right.appendChild(det);
  }
  sec.append(left, right);
  return sec;
}

(function () {
  const key = document.body.dataset.work;
  const data = WORKS[key];
  if (!data) return;
  document.getElementById('heading').textContent = data.heading;
  document.getElementById('lead').textContent = data.lead;
  const tabs = document.getElementById('tabs');
  const panel = document.getElementById('panel');
  const btns = [];

  function select(i, fromHash) {
    btns.forEach((b, j) => { b.setAttribute('aria-selected', j === i ? 'true' : 'false'); b.tabIndex = j === i ? 0 : -1; });
    panel.replaceChildren();
    const t = data.tabs[i];
    if (t.interview) panel.appendChild(renderInterview());
    else t.blocks.forEach(b => panel.appendChild(renderBlock(b)));
    panel.setAttribute('aria-labelledby', 'tab-' + i);
    if (!fromHash && history.replaceState) history.replaceState(null, '', '#' + t.key);
  }

  // URLの # に合うタブの番号（なければ 0）
  function indexFromHash() {
    const h = location.hash.replace('#', '');
    const i = data.tabs.findIndex(t => t.key === h);
    return i < 0 ? 0 : i;
  }

  data.tabs.forEach((t, i) => {
    const b = el('button', 'tab', t.label);
    b.type = 'button'; b.id = 'tab-' + i; b.setAttribute('role', 'tab');
    b.addEventListener('click', () => select(i));
    b.addEventListener('keydown', e => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        const n = (i + (e.key === 'ArrowRight' ? 1 : data.tabs.length - 1)) % data.tabs.length;
        select(n); btns[n].focus();
      }
    });
    btns.push(b); tabs.appendChild(b);
  });

  if (data.next) {
    const a = el('a', 'next-work', data.next.label);
    a.href = data.next.href;
    panel.after(a);
  }

  window.addEventListener('hashchange', () => select(indexFromHash(), true));
  select(indexFromHash(), true);
})();
