import "./style.css";

document.querySelector("#app").innerHTML = `
<div class="card">
  <div class="card-header">
    <h1>Border Radius Preview</h1>
    <p>Adjust the slider to see the border radius in action</p>
  </div>

  <div class="card-body">
    <div class="preview-container">
      <div class="preview-box"></div>
    </div>
    <div class="slider-container">
      <div class="slider-value-container">
        <p>Border Radius</p>
        <p class="slider-value"><span>0</span>px</p>
      </div>
      <input class="slider" type="range" min="0" max="100" value="30" />
    </div>
  </div>

  <div class="card-footer">
    <p>CSS Code</p>
    <div class="code-review">
      <code class="css-code" lang="css"> border-radius: 0px </code>
      <button class="copy-btn">Copy</button>
    </div>
  </div>
</div>
`;

const slider = document.querySelector(".slider");
const value = document.querySelector(".slider-value span");
const box = document.querySelector(".preview-box");
const code = document.querySelector(".css-code");
const copyBtn = document.querySelector(".copy-btn");

calculateValue();

slider.addEventListener("input", function () {
  calculateValue();
});

copyBtn.addEventListener("click", function (e) {
  navigator.clipboard.writeText(code.textContent);
});

function calculateValue() {
  let valuePercentage = (slider.value / slider.max) * 100;
  slider.style.background = `linear-gradient(to right, var(--blue) ${valuePercentage}%, #ebe9e7 ${valuePercentage}%)`;
  renderSliderValue();
}

function renderSliderValue() {
  value.textContent = slider.value;
  box.style.borderRadius = slider.value + "px";
  code.textContent = `border-radius: ${slider.value}px;`;
}
