let input;
let slider;
let button;
let selectElement;
let webContainer;
let iframe;
let isBouncing = false;

function setup() {
  createCanvas(windowWidth, windowHeight);
  input = createInput('淡江大學'); // 產生一個文字方塊，預設文字為 淡江大學
  input.position(10, 10); // 設定輸入框在左上角
  input.size(200, 40); // 設定輸入框寬高
  input.style('font-size', '20px'); // 設定輸入框文字大小
  input.style('background-color', '#9cff9c'); // 設定輸入框背景顏色
  input.style('color', '#f700ff'); // 設定輸入框文字顏色

  slider = createSlider(15, 80, 30); // 建立滑桿，範圍 15-80，預設 30
  slider.position(230, 10); // 位置：10(input.x) + 200(input.width) + 20(間距)
  slider.size(200); // 設定滑桿寬度與文字框相同

  button = createButton('跳動'); // 產生一個按鈕
  button.position(450, 10); // 位置：230(slider.x) + 200(slider.width) + 20(間距)
  button.mousePressed(() => isBouncing = !isBouncing); // 按下按鈕切換跳動狀態

  selectElement = createSelect(); // 產生下拉式選單
  selectElement.position(520, 10); // 設定位置在按鈕右邊 (450 + 寬度 + 間距)
  selectElement.option('選擇');
  selectElement.option('淡江大學');
  selectElement.option('淡江教科系');
  selectElement.changed(updateIframe); // 當選項改變時執行 updateIframe

  // 產生一個 DIV 作為網頁容器
  webContainer = createDiv('');
  webContainer.style('position', 'fixed'); // 固定位置，不隨滾動移動
  webContainer.style('top', '120px');
  webContainer.style('left', '200px');
  webContainer.style('right', '200px');
  webContainer.style('bottom', '120px');
  webContainer.style('border', '2px solid #ccc'); // 加個邊框以利辨識
  webContainer.style('box-shadow', '0 4px 8px rgba(0,0,0,0.2)'); // 加個陰影，增加立體感
  webContainer.style('z-index', '10'); // 確保在 p5 畫布之上

  // 在 DIV 內建立 iframe 來載入指定網頁
  iframe = createElement('iframe');
  iframe.attribute('src', 'https://www.et.tku.edu.tw');
  iframe.style('width', '100%');
  iframe.style('height', '100%');
  iframe.style('border', 'none'); // 移除 iframe 預設邊框
  iframe.parent(webContainer); // 將 iframe 放入 DIV 容器中

  webContainer.hide(); // 預設狀態為隱藏 (因為預設選項是 "選擇")
}

function draw() {
  background('#ffffff'); // 設定背景顏色
  let txt = input.value(); // 取得輸入框的內容
  let s = slider.value(); // 取得滑桿數值
  textSize(s); // 依據滑桿設定文字大小
  let w = textWidth(txt) + 20; // 計算文字寬度，並加上一個空白的距離

  let colors = ["#fec5bb", "#fcd5ce", "#fae1dd", "#f8edeb", "#e8e8e4", "#d8e2dc", "#ece4db", "#ffe5d9", "#ffd7ba", "#fec89a"];

  if (textWidth(txt) > 0) { // 確保有文字才繪製
    for (let y = 100; y < height ; y += (s + 20)) { // 垂直方向迴圈，間距為文字高度+指定間距(20)
      let colIndex = 0;
      for (let x = 0; x < width; x += w) { // 水平方向迴圈
        fill(colors[colIndex % colors.length]); // 依序設定每一列(直列)的顏色
        let yOffset = 0;
        if (isBouncing) {
          yOffset = sin(frameCount * 0.1 + x * 0.05 + y * 0.1) * 15; // 加入 x 與 y 參數，讓每一行產生獨立的波浪
        }
        text(txt, x, y + yOffset); // 繪製文字，加上偏移量
        colIndex++;
      }
    }
  }
}

function updateIframe() {
  let selected = selectElement.value();
  if (selected === '選擇') {
    webContainer.hide();
  } else if (selected === '淡江大學') {
    webContainer.show();
    iframe.attribute('src', 'https://www.tku.edu.tw');
  } else if (selected === '淡江教科系') {
    webContainer.show();
    iframe.attribute('src', 'https://www.et.tku.edu.tw');
  }
}
