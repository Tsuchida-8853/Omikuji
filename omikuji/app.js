// おみくじの結果リスト
const RESULTS = [
  { key: 'daikichi', label: '大大吉！' },
  { key: 'chukichi', label: '中吉' },
  { key: 'shokichi', label: '小吉' },
  { key: 'kichi', label: '吉' },
  { key: 'suekichi', label: '末吉' },
  { key: 'kyo', label: '凶' }
];

document.addEventListener('DOMContentLoaded', () => {
  const drawBtn = document.getElementById('drawBtn');
  const resultText = document.getElementById('resultText');
  const resultCard = document.getElementById('resultCard');

  // 初期状態クラス
  resultCard.classList.add('hidden');

  function pickRandom() {
    const i = Math.floor(Math.random() * RESULTS.length);
    return RESULTS[i];
  }

  function showResult(item) {
    // テキスト、クラスをセット
    resultText.textContent = item.label;
    // クラスをクリアしてから追加してアニメを確実に動かす
    resultText.className = 'result-text ' + item.key;
    resultCard.classList.remove('hidden');
    // 再トリガーのため一旦クラス削除
    resultCard.classList.remove('reveal');
    // 少し待ってからアニメ付与
    requestAnimationFrame(() => {
      // 次のフレームで付与
      resultCard.classList.add('reveal');
    });
    // ボタンに簡易なフィードバック
    drawBtn.disabled = true;
    drawBtn.style.opacity = '0.9';
    setTimeout(() => {
      drawBtn.disabled = false;
      drawBtn.style.opacity = '';
    }, 900);
  }

  // クリック（または Enter / Space キー）で引く
  drawBtn.addEventListener('click', () => {
    const item = pickRandom();
    showResult(item);
  });

  drawBtn.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      drawBtn.click();
    }
  });

  // 初回の軽いフェードイン
  setTimeout(() => {
    resultCard.classList.remove('hidden');
    resultText.textContent = 'タップしておみくじを引く';
    resultText.className = 'result-text';
  }, 300);
});
