document.addEventListener("DOMContentLoaded", function () {
  const table = document.getElementById("table").children[1].children;

  const meaning = [
    [
      "500 000",
      "408 734",
      "263 456",
      "365 245",
      "480 521",
      "500 521",
      "4 805 121",
    ],
    [
      "311 555",
      "301 265",
      "295 689",
      "302 000",
      "423 000",
      "300 000",
      "300 000",
    ],
    ["102 699", "101 126", "86 522", "98 555", "100 000", "100 000", "100 000"],
    ["86 655", "98 334", "102 555", "101 111", "100 521", "100 521", "100 521"],
    ["1000", "911", "1 500", "1 550", "900", "1 300", "900"],
    ["908", "1200", "1 500", "1 300", "800", "1 200", "800"],
    ["800", "855", "1 000", "950", "1 100", "1 000", "900"],
    ["850", "800", "900", "1 000", "1 300", "1 300", "900"],
    ["43", "56", "65", "42", "36", "34", "34"],
    ["43", "56", "64", "59", "36", "34", "32"],
  ];

  function angleBetweenAdjacentAndHypotenuse(catheterOne, hypotenuseWidth) {
    const a = Number(catheterOne);
    const c = Number(hypotenuseWidth);
    if (!Number.isFinite(a) || !Number.isFinite(c) || a <= 0 || c <= 0)
      return NaN;

    const cosTheta = Math.max(-1, Math.min(1, a / c));
    const thetaRad = Math.acos(cosTheta);
    return (thetaRad * 180) / Math.PI;
  }

  function rotateHypotenuseAroundStart(hypotenuseEl, angleDeg) {
    if (!hypotenuseEl) return;
    hypotenuseEl.style.transformOrigin = "0 0";
    const a = ((angleDeg % 360) + 360) % 360;
    hypotenuseEl.style.transform = `rotate(${a}deg)`;
  }

  function rotateHypotenuseAroundStartCW(hypotenuseEl, angleDeg) {
    if (!hypotenuseEl) return;
    hypotenuseEl.style.transformOrigin = "0 0";
    const a = ((-angleDeg % 360) + 360) % 360;
    hypotenuseEl.style.transform = `rotate(${a}deg)`;
  }

  function Hypotenuse(bottomOne, bottomTwo, hypotenuse) {
    const catheterOne = ((((table[0].offsetWidth - 42) / 100) * 80) / 100) * 13;
    const catheterTwo = bottomTwo - bottomOne;
    const hypotenuseWidth = Math.hypot(catheterOne, catheterTwo);
    hypotenuse.style.width = hypotenuseWidth + "px";
    const corner = angleBetweenAdjacentAndHypotenuse(
      catheterOne,
      hypotenuseWidth,
    );
    if (bottomTwo > bottomOne) {
      rotateHypotenuseAroundStartCW(hypotenuse, corner);
    } else {
      rotateHypotenuseAroundStart(hypotenuse, corner);
    }

    hypotenuse.style.bottom = `${bottomOne + 5}px`;
  }

  for (let i = 0; i < table.length; i += 2) {
    table[i].style.cursor = "pointer";
    table[i].addEventListener("click", function () {
      if (window.getComputedStyle(table[i + 1]).display !== "none") {
        table[i + 1].style.display = "none";
      } else {
        table[i + 1].style.display = "table-row";
      }
    });

    let targetElement = table[i].children[1].children[0];
    targetElement.textContent = meaning[i / 2][5];

    targetElement = table[i].children[2].children[0];
    targetElement.textContent = meaning[i / 2][4];

    targetElement = table[i].children[3].children[0];
    targetElement.textContent = meaning[i / 2][6];

    let currentDay = parseFloat(
      meaning[Math.floor(i / 2)][5].replace(/\s+/g, ""),
    );
    let yesterday = parseFloat(
      meaning[Math.floor(i / 2)][4].replace(/\s+/g, ""),
    );

    targetElement = table[i].children[2].children[1];
    targetElement.textContent =
      Math.round(((currentDay - yesterday) * 100) / yesterday) + "%";

    if (Math.round(((currentDay - yesterday) * 100) / yesterday) < 0) {
      table[i].children[2].children[1].classList.add("red_color");
      table[i].children[2].classList.add("red");
    } else if (Math.round(((currentDay - yesterday) * 100) / yesterday) > 0) {
      table[i].children[2].children[1].classList.add("green_color");
      table[i].children[2].classList.add("green");
    } else {
      table[i].children[2].children[1].classList.add("green_color");
    }

    if (meaning[Math.floor(i / 2)][0].replace(/\s+/g, "") > 50000) {
      table[i + 1].children[0].children[0].children[15].style.bottom =
        `${(meaning[Math.floor(i / 2)][1].replace(/\s+/g, "") / 100000) * 70 + 6}px`;

      table[i + 1].children[0].children[0].children[16].style.bottom =
        `${(meaning[Math.floor(i / 2)][2].replace(/\s+/g, "") / 100000) * 70 + 6}px`;

      table[i + 1].children[0].children[0].children[17].style.bottom =
        `${(meaning[Math.floor(i / 2)][3].replace(/\s+/g, "") / 100000) * 70 + 6}px`;

      table[i + 1].children[0].children[0].children[18].style.bottom =
        `${(meaning[Math.floor(i / 2)][4].replace(/\s+/g, "") / 100000) * 70 + 6}px`;

      table[i + 1].children[0].children[0].children[19].style.bottom =
        `${(meaning[Math.floor(i / 2)][5].replace(/\s+/g, "") / 100000) * 70 + 6}px`;

      Hypotenuse(
        3,
        (meaning[Math.floor(i / 2)][1].replace(/\s+/g, "") / 100000) * 70 + 6,
        table[i + 1].children[0].children[0].children[25],
      );

      Hypotenuse(
        (meaning[Math.floor(i / 2)][1].replace(/\s+/g, "") / 100000) * 70 + 6,
        (meaning[Math.floor(i / 2)][2].replace(/\s+/g, "") / 100000) * 70 + 6,
        table[i + 1].children[0].children[0].children[26],
      );

      Hypotenuse(
        (meaning[Math.floor(i / 2)][2].replace(/\s+/g, "") / 100000) * 70 + 6,
        (meaning[Math.floor(i / 2)][3].replace(/\s+/g, "") / 100000) * 70 + 6,
        table[i + 1].children[0].children[0].children[27],
      );

      Hypotenuse(
        (meaning[Math.floor(i / 2)][3].replace(/\s+/g, "") / 100000) * 70 + 6,
        (meaning[Math.floor(i / 2)][4].replace(/\s+/g, "") / 100000) * 70 + 6,
        table[i + 1].children[0].children[0].children[28],
      );

      Hypotenuse(
        (meaning[Math.floor(i / 2)][4].replace(/\s+/g, "") / 100000) * 70 + 6,
        (meaning[Math.floor(i / 2)][5].replace(/\s+/g, "") / 100000) * 70 + 6,
        table[i + 1].children[0].children[0].children[29],
      );

      table[i + 1].children[0].children[0].children[20].textContent = "100 000";
      table[i + 1].children[0].children[0].children[21].textContent = "200 000";
      table[i + 1].children[0].children[0].children[22].textContent = "300 000";
      table[i + 1].children[0].children[0].children[23].textContent = "400 000";
      table[i + 1].children[0].children[0].children[24].textContent = "500 000";
    } else if (meaning[Math.floor(i / 2)][0].replace(/\s+/g, "") > 2000) {
      table[i + 1].children[0].children[0].children[15].style.bottom =
        `${(meaning[Math.floor(i / 2)][1].replace(/\s+/g, "") / 10000) * 70 + 6}px`;

      table[i + 1].children[0].children[0].children[16].style.bottom =
        `${(meaning[Math.floor(i / 2)][2].replace(/\s+/g, "") / 10000) * 70 + 6}px`;

      table[i + 1].children[0].children[0].children[17].style.bottom =
        `${(meaning[Math.floor(i / 2)][3].replace(/\s+/g, "") / 10000) * 70 + 6}px`;

      table[i + 1].children[0].children[0].children[18].style.bottom =
        `${(meaning[Math.floor(i / 2)][4].replace(/\s+/g, "") / 10000) * 70 + 6}px`;

      table[i + 1].children[0].children[0].children[19].style.bottom =
        `${(meaning[Math.floor(i / 2)][5].replace(/\s+/g, "") / 10000) * 70 + 6}px`;

      Hypotenuse(
        3,
        (meaning[Math.floor(i / 2)][1].replace(/\s+/g, "") / 10000) * 70 + 6,
        table[i + 1].children[0].children[0].children[25],
      );

      Hypotenuse(
        (meaning[Math.floor(i / 2)][1].replace(/\s+/g, "") / 10000) * 70 + 6,
        (meaning[Math.floor(i / 2)][2].replace(/\s+/g, "") / 10000) * 70 + 6,
        table[i + 1].children[0].children[0].children[26],
      );

      Hypotenuse(
        (meaning[Math.floor(i / 2)][2].replace(/\s+/g, "") / 10000) * 70 + 6,
        (meaning[Math.floor(i / 2)][3].replace(/\s+/g, "") / 10000) * 70 + 6,
        table[i + 1].children[0].children[0].children[27],
      );

      Hypotenuse(
        (meaning[Math.floor(i / 2)][3].replace(/\s+/g, "") / 10000) * 70 + 6,
        (meaning[Math.floor(i / 2)][4].replace(/\s+/g, "") / 10000) * 70 + 6,
        table[i + 1].children[0].children[0].children[28],
      );

      Hypotenuse(
        (meaning[Math.floor(i / 2)][4].replace(/\s+/g, "") / 10000) * 70 + 6,
        (meaning[Math.floor(i / 2)][5].replace(/\s+/g, "") / 10000) * 70 + 6,
        table[i + 1].children[0].children[0].children[29],
      );

      table[i + 1].children[0].children[0].children[20].textContent = "10 000";
      table[i + 1].children[0].children[0].children[21].textContent = "20 000";
      table[i + 1].children[0].children[0].children[22].textContent = "30 000";
      table[i + 1].children[0].children[0].children[23].textContent = "40 000";
      table[i + 1].children[0].children[0].children[24].textContent = "50 000";
    } else if (meaning[Math.floor(i / 2)][0].replace(/\s+/g, "") > 50) {
      table[i + 1].children[0].children[0].children[15].style.bottom =
        `${(meaning[Math.floor(i / 2)][1].replace(/\s+/g, "") / 500) * 70 + 6}px`;

      table[i + 1].children[0].children[0].children[16].style.bottom =
        `${(meaning[Math.floor(i / 2)][2].replace(/\s+/g, "") / 500) * 70 + 6}px`;

      table[i + 1].children[0].children[0].children[17].style.bottom =
        `${(meaning[Math.floor(i / 2)][3].replace(/\s+/g, "") / 500) * 70 + 6}px`;

      table[i + 1].children[0].children[0].children[18].style.bottom =
        `${(meaning[Math.floor(i / 2)][4].replace(/\s+/g, "") / 500) * 70 + 6}px`;

      table[i + 1].children[0].children[0].children[19].style.bottom =
        `${(meaning[Math.floor(i / 2)][5].replace(/\s+/g, "") / 500) * 70 + 6}px`;

      Hypotenuse(
        3,
        (meaning[Math.floor(i / 2)][1].replace(/\s+/g, "") / 500) * 70 + 6,
        table[i + 1].children[0].children[0].children[25],
      );

      Hypotenuse(
        (meaning[Math.floor(i / 2)][1].replace(/\s+/g, "") / 500) * 70 + 6,
        (meaning[Math.floor(i / 2)][2].replace(/\s+/g, "") / 500) * 70 + 6,
        table[i + 1].children[0].children[0].children[26],
      );

      Hypotenuse(
        (meaning[Math.floor(i / 2)][2].replace(/\s+/g, "") / 500) * 70 + 6,
        (meaning[Math.floor(i / 2)][3].replace(/\s+/g, "") / 500) * 70 + 6,
        table[i + 1].children[0].children[0].children[27],
      );

      Hypotenuse(
        (meaning[Math.floor(i / 2)][3].replace(/\s+/g, "") / 500) * 70 + 6,
        (meaning[Math.floor(i / 2)][4].replace(/\s+/g, "") / 500) * 70 + 6,
        table[i + 1].children[0].children[0].children[28],
      );

      Hypotenuse(
        (meaning[Math.floor(i / 2)][4].replace(/\s+/g, "") / 500) * 70 + 6,
        (meaning[Math.floor(i / 2)][5].replace(/\s+/g, "") / 500) * 70 + 6,
        table[i + 1].children[0].children[0].children[29],
      );
      table[i + 1].children[0].children[0].children[20].textContent = "500";
      table[i + 1].children[0].children[0].children[21].textContent = "1 000";
      table[i + 1].children[0].children[0].children[22].textContent = "1 500";
      table[i + 1].children[0].children[0].children[23].textContent = "2 000";
      table[i + 1].children[0].children[0].children[24].textContent = "2 500";
    } else {
      table[i + 1].children[0].children[0].children[15].style.bottom =
        `${(meaning[Math.floor(i / 2)][1].replace(/\s+/g, "") / 20) * 70 + 6}px`;

      table[i + 1].children[0].children[0].children[16].style.bottom =
        `${(meaning[Math.floor(i / 2)][2].replace(/\s+/g, "") / 20) * 70 + 6}px`;

      table[i + 1].children[0].children[0].children[17].style.bottom =
        `${(meaning[Math.floor(i / 2)][3].replace(/\s+/g, "") / 20) * 70 + 6}px`;

      table[i + 1].children[0].children[0].children[18].style.bottom =
        `${(meaning[Math.floor(i / 2)][4].replace(/\s+/g, "") / 20) * 70 + 6}px`;

      table[i + 1].children[0].children[0].children[19].style.bottom =
        `${(meaning[Math.floor(i / 2)][5].replace(/\s+/g, "") / 20) * 70 + 6}px`;

      Hypotenuse(
        3,
        (meaning[Math.floor(i / 2)][1].replace(/\s+/g, "") / 20) * 70 + 6,
        table[i + 1].children[0].children[0].children[25],
      );

      Hypotenuse(
        (meaning[Math.floor(i / 2)][1].replace(/\s+/g, "") / 20) * 70 + 6,
        (meaning[Math.floor(i / 2)][2].replace(/\s+/g, "") / 20) * 70 + 6,
        table[i + 1].children[0].children[0].children[26],
      );

      Hypotenuse(
        (meaning[Math.floor(i / 2)][2].replace(/\s+/g, "") / 20) * 70 + 6,
        (meaning[Math.floor(i / 2)][3].replace(/\s+/g, "") / 20) * 70 + 6,
        table[i + 1].children[0].children[0].children[27],
      );

      Hypotenuse(
        (meaning[Math.floor(i / 2)][3].replace(/\s+/g, "") / 20) * 70 + 6,
        (meaning[Math.floor(i / 2)][4].replace(/\s+/g, "") / 20) * 70 + 6,
        table[i + 1].children[0].children[0].children[28],
      );

      Hypotenuse(
        (meaning[Math.floor(i / 2)][4].replace(/\s+/g, "") / 20) * 70 + 6,
        (meaning[Math.floor(i / 2)][5].replace(/\s+/g, "") / 20) * 70 + 6,
        table[i + 1].children[0].children[0].children[29],
      );
      table[i + 1].children[0].children[0].children[20].textContent = "20";
      table[i + 1].children[0].children[0].children[21].textContent = "40";
      table[i + 1].children[0].children[0].children[22].textContent = "60";
      table[i + 1].children[0].children[0].children[23].textContent = "80";
      table[i + 1].children[0].children[0].children[24].textContent = "100";
    }
  }

  window.addEventListener("resize", () => {
    window.location.reload();
  });
});
