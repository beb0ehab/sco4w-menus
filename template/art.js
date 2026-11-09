/* رسومات المنتجات (بدل الصور لحد ما صور العميل توصل).
   في config: art: { shape: "tee", color: "#c4532d", accent: "#2a1c14", colors: [...] }
   الأشكال: tee, dress, hoodie, pants, lipstick, gloss, palette, compact, pencil,
            bottleRound, bottleSquare, bottleTall, jar, vial */
(function () {
  function shade(hex, amt) {
    var h = hex.replace("#", "");
    if (h.length === 3) h = h.split("").map(function (c) { return c + c; }).join("");
    var n = parseInt(h, 16), r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
    function f(c) { return Math.max(0, Math.min(255, Math.round(amt < 0 ? c * (1 + amt) : c + (255 - c) * amt))); }
    return "rgb(" + f(r) + "," + f(g) + "," + f(b) + ")";
  }
  var S = {
    tee: function (c, a) {
      return '<path d="M70 30 L38 44 L16 80 L44 94 L56 80 L56 198 L144 198 L144 80 L156 94 L184 80 L162 44 L130 30 Q100 54 70 30Z" fill="' + c + '"/>' +
        '<path d="M56 80 L56 198 L72 198 L72 92Z" fill="' + shade(c, -0.12) + '"/>' +
        '<path d="M70 30 Q100 54 130 30" fill="none" stroke="' + shade(c, -0.25) + '" stroke-width="5"/>' +
        '<path d="M60 186 H140" stroke="' + shade(c, -0.15) + '" stroke-width="2" stroke-dasharray="4 4"/>';
    },
    dress: function (c, a) {
      return '<path d="M82 22 L72 28 L76 72 Q58 118 36 198 L164 198 Q142 118 124 72 L128 28 L118 22 Q100 44 82 22Z" fill="' + c + '"/>' +
        '<path d="M76 72 Q58 118 36 198 L64 198 Q74 130 88 74Z" fill="' + shade(c, -0.12) + '"/>' +
        '<rect x="74" y="66" width="52" height="10" rx="3" fill="' + (a || shade(c, -0.3)) + '"/>' +
        '<g fill="' + shade(c, 0.35) + '"><circle cx="70" cy="140" r="5"/><circle cx="110" cy="120" r="4"/><circle cx="130" cy="166" r="5"/><circle cx="92" cy="176" r="4"/><circle cx="100" cy="96" r="3"/></g>';
    },
    hoodie: function (c, a) {
      return '<path d="M66 40 L34 56 L20 156 L44 160 L56 98 L56 198 L144 198 L144 98 L156 160 L180 156 L166 56 L134 40Z" fill="' + c + '"/>' +
        '<path d="M66 40 Q100 -2 134 40 Q100 66 66 40Z" fill="' + shade(c, -0.18) + '"/>' +
        '<path d="M74 140 H126 L122 172 H78Z" fill="' + shade(c, -0.1) + '"/>' +
        '<path d="M92 52 V84 M108 52 V84" stroke="' + (a || shade(c, -0.4)) + '" stroke-width="3" stroke-linecap="round"/>';
    },
    pants: function (c, a) {
      return '<path d="M58 22 L142 22 L154 198 L114 198 L100 84 L86 198 L46 198Z" fill="' + c + '"/>' +
        '<rect x="58" y="22" width="84" height="14" fill="' + shade(c, -0.2) + '"/>' +
        '<path d="M100 36 V84" stroke="' + shade(c, -0.25) + '" stroke-width="3"/>' +
        '<path d="M64 44 Q74 60 90 50 M136 44 Q126 60 110 50" fill="none" stroke="' + shade(c, -0.25) + '" stroke-width="3"/>';
    },
    lipstick: function (c, a) {
      a = a || "#2b2024";
      return '<rect x="76" y="112" width="48" height="86" rx="6" fill="' + a + '"/>' +
        '<rect x="80" y="88" width="40" height="28" rx="3" fill="#d6d2cf"/>' +
        '<path d="M86 90 L86 50 Q86 40 96 36 L114 28 L114 90Z" fill="' + c + '"/>' +
        '<path d="M90 88 L90 54" stroke="#fff" stroke-opacity=".35" stroke-width="4" stroke-linecap="round"/>' +
        '<rect x="84" y="150" width="32" height="3" fill="#fff" opacity=".25"/>';
    },
    gloss: function (c, a) {
      a = a || "#2b2024";
      return '<rect x="82" y="80" width="36" height="118" rx="14" fill="' + c + '" opacity=".9"/>' +
        '<rect x="88" y="96" width="6" height="88" rx="3" fill="#fff" opacity=".45"/>' +
        '<rect x="84" y="24" width="32" height="62" rx="8" fill="' + a + '"/>';
    },
    pencil: function (c, a) {
      return '<g transform="rotate(-28 100 110)"><rect x="90" y="40" width="20" height="150" rx="4" fill="' + (a || "#2b2024") + '"/>' +
        '<path d="M90 40 L100 10 L110 40Z" fill="#e9d8c8"/><path d="M96 22 L100 10 L104 22Z" fill="' + c + '"/></g>';
    },
    palette: function (c, a, cols) {
      cols = cols || ["#e7c3b0", "#b9826b", "#7a4b3a", "#d9a3a6", "#9a5a7c", "#4b2a3a"];
      var dots = "";
      cols.slice(0, 6).forEach(function (k, i) {
        var x = 58 + (i % 3) * 42, y = 92 + Math.floor(i / 3) * 44;
        dots += '<rect x="' + (x - 17) + '" y="' + (y - 17) + '" width="34" height="34" rx="8" fill="' + k + '"/>';
      });
      return '<rect x="24" y="56" width="152" height="120" rx="18" fill="' + c + '"/>' +
        '<rect x="30" y="62" width="140" height="108" rx="14" fill="' + shade(c, -0.15) + '"/>' + dots;
    },
    compact: function (c, a) {
      a = a || "#2b2024";
      return '<ellipse cx="100" cy="128" rx="74" ry="66" fill="' + a + '"/>' +
        '<ellipse cx="100" cy="124" rx="56" ry="50" fill="' + c + '"/>' +
        '<path d="M70 110 Q90 92 116 100" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="6" stroke-linecap="round"/>';
    },
    bottleRound: function (c, a) {
      a = a || "#3a2a20";
      return '<rect x="84" y="26" width="32" height="30" rx="6" fill="' + a + '"/>' +
        '<rect x="92" y="56" width="16" height="16" fill="' + shade(c, -0.2) + '"/>' +
        '<circle cx="100" cy="136" r="64" fill="' + c + '" opacity=".92"/>' +
        '<ellipse cx="76" cy="116" rx="12" ry="26" fill="#fff" opacity=".3"/>' +
        '<rect x="72" y="132" width="56" height="30" rx="4" fill="#fbf6ee" opacity=".9"/>' +
        '<rect x="82" y="142" width="36" height="3" fill="' + a + '" opacity=".6"/><rect x="88" y="150" width="24" height="3" fill="' + a + '" opacity=".4"/>';
    },
    bottleSquare: function (c, a) {
      a = a || "#3a2a20";
      return '<rect x="80" y="22" width="40" height="40" rx="4" fill="' + a + '"/>' +
        '<rect x="90" y="62" width="20" height="12" fill="' + shade(c, -0.2) + '"/>' +
        '<rect x="46" y="74" width="108" height="124" rx="14" fill="' + c + '" opacity=".92"/>' +
        '<rect x="58" y="86" width="14" height="96" rx="7" fill="#fff" opacity=".28"/>' +
        '<rect x="74" y="120" width="56" height="34" rx="3" fill="#fbf6ee" opacity=".9"/>' +
        '<rect x="84" y="132" width="36" height="3" fill="' + a + '" opacity=".6"/><rect x="90" y="140" width="24" height="3" fill="' + a + '" opacity=".4"/>';
    },
    bottleTall: function (c, a) {
      a = a || "#3a2a20";
      return '<rect x="86" y="14" width="28" height="44" rx="12" fill="' + a + '"/>' +
        '<rect x="92" y="58" width="16" height="10" fill="' + shade(c, -0.2) + '"/>' +
        '<path d="M74 68 H126 L134 198 H66Z" fill="' + c + '" opacity=".92"/>' +
        '<path d="M80 80 L76 186" stroke="#fff" stroke-opacity=".3" stroke-width="8" stroke-linecap="round"/>' +
        '<rect x="82" y="118" width="40" height="40" rx="20" fill="#fbf6ee" opacity=".9"/>';
    },
    jar: function (c, a) {
      a = a || "#3a2a20";
      return '<path d="M60 60 Q100 6 140 60Z" fill="' + a + '"/><circle cx="100" cy="26" r="9" fill="' + a + '"/>' +
        '<rect x="54" y="60" width="92" height="12" rx="3" fill="' + shade(a, 0.2) + '"/>' +
        '<path d="M58 72 H142 Q150 140 128 198 H72 Q50 140 58 72Z" fill="' + c + '"/>' +
        '<path d="M66 110 H134 M62 140 H138" stroke="' + shade(c, -0.25) + '" stroke-width="3"/>' +
        '<g fill="' + shade(c, 0.3) + '"><circle cx="80" cy="125" r="4"/><circle cx="100" cy="125" r="4"/><circle cx="120" cy="125" r="4"/></g>';
    },
    vial: function (c, a) {
      a = a || "#3a2a20";
      return '<g transform="rotate(-12 100 110)"><rect x="88" y="20" width="24" height="28" rx="4" fill="' + a + '"/>' +
        '<rect x="84" y="48" width="32" height="140" rx="10" fill="' + c + '" opacity=".9"/>' +
        '<rect x="90" y="60" width="6" height="110" rx="3" fill="#fff" opacity=".35"/></g>';
    }
  };
  window.MenuArt = function (o) {
    var f = S[o.shape] || S.tee;
    return '<svg viewBox="0 0 200 216" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
      '<ellipse cx="100" cy="204" rx="62" ry="7" fill="#000" opacity=".08"/>' +
      f(o.color || "#999", o.accent, o.colors) + "</svg>";
  };
})();
