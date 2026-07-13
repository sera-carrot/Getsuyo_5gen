
  // 1. あらかじめ入力しておく「商品データ集」
  const products = {
    'A': {
      detailImage1: 'https://media.delishkitchen.tv/article/1100/eco9bggfutt.jpeg?version=1636508482',
      detailImage2: 'https://media.delishkitchen.tv/article/1100/eco9bggfutt.jpeg?version=1636508482',
      detailImage3: 'https://media.delishkitchen.tv/article/1100/eco9bggfutt.jpeg?version=1636508482',
      detailImage4: 'https://media.delishkitchen.tv/article/1100/eco9bggfutt.jpeg?version=1636508482',
      detailImage5: 'https://media.delishkitchen.tv/article/1100/eco9bggfutt.jpeg?version=1636508482',
      detailName: 'にんじん',
    },
    'B': {
      detailImage1: 'https://t3.ftcdn.net/jpg/02/92/44/82/360_F_292448280_UHwChgVEnLBTgcq0qtYQaDe5Oe4FEf5Y.jpg',
      detailImage2: 'https://t3.ftcdn.net/jpg/02/92/44/82/360_F_292448280_UHwChgVEnLBTgcq0qtYQaDe5Oe4FEf5Y.jpg',
      detailImage3: 'https://t3.ftcdn.net/jpg/02/92/44/82/360_F_292448280_UHwChgVEnLBTgcq0qtYQaDe5Oe4FEf5Y.jpg',
      detailImage4: 'https://t3.ftcdn.net/jpg/02/92/44/82/360_F_292448280_UHwChgVEnLBTgcq0qtYQaDe5Oe4FEf5Y.jpg',
      detailImage5: 'https://t3.ftcdn.net/jpg/02/92/44/82/360_F_292448280_UHwChgVEnLBTgcq0qtYQaDe5Oe4FEf5Y.jpg',
      detailName: 'ぶどう',
    },
};
const urlParams = new URLSearchParams(window.location.search);
  const productId = urlParams.get('id'); // 'A' や 'B' や 'C' が入る

  // 3. 読み取った商品のデータをデータ集から引っ張ってくる
  const currentProduct = products[productId];

  // 4. もしデータが存在したら、完成済みのデザイン（HTML）にはめ込む
  if (currentProduct) {
    document.getElementById('detailName').innerText = currentProduct.detailName;
    document.getElementById('detailImage1').src = currentProduct.detailImage1;
    document.getElementById('detailImage2').src = currentProduct.detailImage2;
    document.getElementById('detailImage3').src = currentProduct.detailImage3;
    document.getElementById('detailImage4').src = currentProduct.detailImage4;
    document.getElementById('detailImage5').src = currentProduct.detailImage5;
  } else {
    // 万が一URLがバグっていた場合の対策
    document.getElementById('detailName').innerText = '商品が見つかりません';
  }
  