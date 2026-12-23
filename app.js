/* DexFeeCheck UI */
(function () {
  "use strict";

  var REF_URL = typeof AXIOM_REFERRAL_URL !== "undefined" ? AXIOM_REFERRAL_URL : "https://axiom.trade/";
  var REF_CODE = typeof AXIOM_REFERRAL_CODE !== "undefined" ? AXIOM_REFERRAL_CODE : "PENDING_CODE";
  var BASE_FEE = typeof AXIOM_BASE_FEE_PCT !== "undefined" ? AXIOM_BASE_FEE_PCT : 1;
  var DISCOUNT = typeof AXIOM_REFERRAL_DISCOUNT_PCT !== "undefined" ? AXIOM_REFERRAL_DISCOUNT_PCT : 10;

  var I18N = {
    en: {
      title: "Axiom Referral Code & 10% Fee Discount Calculator | DexFeeCheck",
      desc: "Calculate monthly and yearly trading fee savings with the Axiom 10% referral fee discount, and compare spot fees across Axiom, Terminal, GMGN, Trojan and Photon.",
      brand_tag: "Trading app fee reference",
      nav_calc: "Calculator",
      nav_compare: "Comparison",
      nav_sources: "Sources",
      h1: "Axiom Referral Code & 10% Fee Discount Calculator",
      lead: "Enter your monthly trading volume to see Axiom fees before and after the 10% referral discount. Figures use Axiom's standard 1% fee unless you change the rate.",
      calc_h: "Savings calculator",
      vol_label: "Monthly trading volume (USD)",
      quick_label: "Quick select",
      rate_label: "Base fee rate (%)",
      rate_hint: "Default 1% is Axiom's standard fee. Adjust it to model a different rate.",
      reset_rate: "Reset to 1%",
      discount_label: "Referral discount",
      out_before: "Monthly fee, no discount",
      out_after: "Monthly fee, with 10% discount",
      out_month: "Monthly savings",
      out_year: "Yearly savings",
      out_rate: "Effective fee rate after discount",
      formula: "Fee = volume × fee rate. Discounted fee = fee × (1 − 10%). Yearly savings = monthly savings × 12. Network (gas/priority) fees are not included.",
      code_h: "Axiom referral code",
      code_note_pending: "Referral code not published yet.",
      code_note: "Enter this code when signing up, or open Axiom with the button.",
      copy: "Copy code",
      copied: "Copied",
      cta: "Open Axiom",
      cmp_h: "Spot fee comparison",
      cmp_note: "Only figures stated in each project's official documentation are listed. Unconfirmed items say \"Check official page\". Checked 2026-12-23.",
      th_app: "App",
      th_fee: "Standard spot fee",
      th_discount: "Discount / cashback",
      th_chains: "Chains",
      th_src: "Source",
      check: "Check official page",
      r_axiom_fee: "1%",
      r_axiom_disc: "10% fee discount when signing up via a referral link. Volume-tier cashback: Wood 0.05% up to Champion 0.25%.",
      r_axiom_chains: "Solana, BSC, Ethereum",
      r_terminal_fee: "Check official page",
      r_terminal_disc: "Up to 35% cashback on trading fees; 35% cashback for users who join via a referral link.",
      r_terminal_chains: "Solana, Ethereum, Base, BNB Chain, Arc, Robinhood, Elysium",
      r_gmgn_fee: "1% per transaction",
      r_gmgn_disc: "No user-side discount stated in official docs (referral rebates are for referrers).",
      r_gmgn_chains: "Solana, BSC, Ethereum, Tron, Base, Blast",
      r_trojan_fee: "1% (successful transactions only)",
      r_trojan_disc: "20% cashback on trading fees for all users.",
      r_trojan_chains: "Solana",
      r_photon_fee: "1% on every buy and sell",
      r_photon_disc: "Check official page",
      r_photon_chains: "Solana, Ethereum",
      src_h: "Sources",
      src_axiom_note: "Axiom docs were read from the Internet Archive copy because the live docs did not respond on 2026-12-23.",
      foot_note: "DexFeeCheck is an independent reference page and is not affiliated with Axiom or any app listed. Fees can change; confirm on each official page before trading.",
      foot_nfa: "Not financial advice.",
      pg_heading: "Keep the Safety Net Open",
      pg_toggle_hint: "10-Chain Voluntary MIT Maintenance",
      pg_lead: "Zero-custody, MIT-licensed emergency safety infrastructure and open-source fee tools. If this calculator saved you fees, you can voluntarily support ongoing maintenance across 10 chains.",
      qf_banner_text: "QF Matching Active — $1 support gets amplified by the matching pool",
      qf_btn_default: "Open Matching Round",
      pg_copy_btn: "Copy",
      pg_disclaimer: "Voluntary, non-refundable donation for MIT open-source maintenance. No equity, no token, no SLA, no warranty, and no obligation of future work.",
      lang_btn: "日本語"
    },
    ja: {
      title: "Axiom紹介コード・10%手数料割引シミュレーター | DexFeeCheck",
      desc: "Axiomの紹介リンク経由の10%手数料割引で、月間・年間どれだけ手数料を節約できるかを計算。Axiom・Terminal・GMGN・Trojan・Photonのスポット手数料を比較します。",
      brand_tag: "取引アプリ手数料リファレンス",
      nav_calc: "計算",
      nav_compare: "比較表",
      nav_sources: "出典",
      h1: "Axiom紹介コード・10%手数料割引シミュレーター",
      lead: "月間取引量を入力すると、紹介割引10%の適用前と適用後のAxiom手数料がわかります。手数料率を変えない限り、Axiomの標準手数料1%で計算します。",
      calc_h: "節約額シミュレーター",
      vol_label: "月間取引量（USD）",
      quick_label: "クイック選択",
      rate_label: "基準手数料率（%）",
      rate_hint: "初期値の1%はAxiomの標準手数料です。別の率で試す場合は変更できます。",
      reset_rate: "1%に戻す",
      discount_label: "紹介割引",
      out_before: "月間手数料（割引なし）",
      out_after: "月間手数料（10%割引適用）",
      out_month: "月間節約額",
      out_year: "年間節約額",
      out_rate: "割引後の実質手数料率",
      formula: "手数料 ＝ 取引量 × 手数料率。割引後の手数料 ＝ 手数料 ×（1 − 10%）。年間節約額 ＝ 月間節約額 × 12。ネットワーク手数料（ガス・優先手数料）は含みません。",
      code_h: "Axiom紹介コード",
      code_note_pending: "紹介コードはまだ公開されていません。",
      code_note: "登録時にこのコードを入力するか、ボタンからAxiomを開いてください。",
      copy: "コードをコピー",
      copied: "コピーしました",
      cta: "Axiomを開く",
      cmp_h: "スポット手数料の比較",
      cmp_note: "各プロジェクトの公式ドキュメントに記載のある数値のみ掲載しています。確認できなかった項目は「公式ページ確認」としています。確認日：2026-12-23。",
      th_app: "アプリ",
      th_fee: "標準スポット手数料",
      th_discount: "割引・キャッシュバック",
      th_chains: "対応チェーン",
      th_src: "出典",
      check: "公式ページ確認",
      r_axiom_fee: "1%",
      r_axiom_disc: "紹介リンク経由で登録すると手数料10%割引。取引量ランクによるキャッシュバックはWood 0.05%〜Champion 0.25%。",
      r_axiom_chains: "Solana、BSC、Ethereum",
      r_terminal_fee: "公式ページ確認",
      r_terminal_disc: "取引手数料の最大35%をキャッシュバック。紹介リンク経由で参加したユーザーは35%キャッシュバック。",
      r_terminal_chains: "Solana、Ethereum、Base、BNB Chain、Arc、Robinhood、Elysium",
      r_gmgn_fee: "1回の取引につき1%",
      r_gmgn_disc: "利用者側の割引は公式ドキュメントに記載なし（紹介リベートは紹介者向け）。",
      r_gmgn_chains: "Solana、BSC、Ethereum、Tron、Base、Blast",
      r_trojan_fee: "1%（成功した取引のみ）",
      r_trojan_disc: "全ユーザーに取引手数料の20%をキャッシュバック。",
      r_trojan_chains: "Solana",
      r_photon_fee: "買い・売りそれぞれ1%",
      r_photon_disc: "公式ページ確認",
      r_photon_chains: "Solana、Ethereum",
      src_h: "出典",
      src_axiom_note: "Axiomの公式ドキュメントは2026-12-23時点で応答がなかったため、Internet Archiveの保存版で確認しています。",
      foot_note: "DexFeeCheckは独立した参考ページで、Axiomおよび掲載アプリとは関係ありません。手数料は変更される場合があるため、取引前に各公式ページでご確認ください。",
      foot_nfa: "投資助言ではありません。",
      pg_heading: "公共安全網をオープンに保つ",
      pg_toggle_hint: "10チェーン任意・MIT保守支援",
      pg_lead: "資産預かりゼロ・MITライセンスの緊急安全インフラおよびオープンソース手数料ツールです。手数料節約に役立った場合、10チェーンから任意で保守支援できます。",
      qf_banner_text: "QFマッチング増幅中（$1の応援が財団プールで増幅）",
      qf_btn_default: "マッチングラウンドを開く",
      pg_copy_btn: "コピー",
      pg_disclaimer: "MITオープンソース保守のための任意・返金不可の支援です。持分・トークン・SLA・保証および将来の作業義務は一切伴いません。",
      lang_btn: "English"
    }
  };

  var lang = "en";
  var q = /[?&]lang=(en|ja)($|[#&])/.exec(location.search);
  if (q) lang = q[1];
  try {
    var saved = localStorage.getItem("dexfeecheck_lang");
    if (!q && (saved === "ja" || saved === "en")) lang = saved;
  } catch (e) {}

  function $(sel) { return document.querySelector(sel); }
  function $all(sel) { return Array.prototype.slice.call(document.querySelectorAll(sel)); }

  function fmtUsd(n) {
    var digits = n !== 0 && Math.abs(n) < 1 ? 4 : 2;
    return new Intl.NumberFormat(lang === "ja" ? "ja-JP" : "en-US", {
      style: "currency", currency: "USD", minimumFractionDigits: digits, maximumFractionDigits: digits
    }).format(n);
  }
  function fmtPct(n) {
    return (Math.round(n * 10000) / 10000).toString() + "%";
  }

  function applyReferral() {
    $all("[data-ref-link]").forEach(function (a) {
      a.setAttribute("href", REF_URL);
      a.setAttribute("rel", "nofollow sponsored noopener");
      a.setAttribute("target", "_blank");
    });
    $all("[data-ref-code]").forEach(function (el) { el.textContent = REF_CODE; });
  }

  function applyLang() {
    var t = I18N[lang];
    document.documentElement.lang = lang;
    document.title = t.title;
    var md = document.querySelector('meta[name="description"]');
    if (md) md.setAttribute("content", t.desc);
    $all("[data-i18n]").forEach(function (el) {
      var k = el.getAttribute("data-i18n");
      if (t[k] != null) el.textContent = t[k];
    });
    var pending = REF_CODE === "PENDING_CODE" || REF_CODE === "";
    $all("[data-code-note]").forEach(function (el) {
      el.textContent = pending ? t.code_note_pending : t.code_note;
    });
    var btn = $("#langToggle");
    btn.textContent = t.lang_btn;
    btn.setAttribute("aria-label", lang === "en" ? "日本語に切り替え" : "Switch to English");
    renderSupportChains();
    renderQfBanner();
    update();
  }

  function update() {
    var vol = $("#volume").value;
    var rate = $("#rate").value;
    var r = DexFeeCalc.computeSavings(vol, rate, DISCOUNT);
    $("#outBefore").textContent = fmtUsd(r.feeBefore);
    $("#outAfter").textContent = fmtUsd(r.feeAfter);
    $("#outMonth").textContent = fmtUsd(r.monthlySavings);
    $("#outYear").textContent = fmtUsd(r.annualSavings);
    $("#outRate").textContent = fmtPct(r.effectiveRatePct);
    $all("[data-quick]").forEach(function (b) {
      var active = DexFeeCalc.toNumber(vol) === Number(b.getAttribute("data-quick"));
      b.setAttribute("aria-pressed", active ? "true" : "false");
    });
  }

  function copyCode() {
    var t = I18N[lang];
    var btn = $("#copyBtn");
    function done() {
      btn.textContent = t.copied;
      setTimeout(function () { btn.textContent = I18N[lang].copy; }, 1500);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(REF_CODE).then(done, function () { fallbackCopy(); done(); });
    } else { fallbackCopy(); done(); }
  }
  function fallbackCopy() {
    var ta = document.createElement("textarea");
    ta.value = REF_CODE;
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); } catch (e) {}
    document.body.removeChild(ta);
  }

  function copyAddress(addr, btn) {
    var t = I18N[lang];
    function done() {
      btn.textContent = t.copied;
      setTimeout(function () { btn.textContent = I18N[lang].pg_copy_btn; }, 1400);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(addr).catch(function () { fallbackCopyText(addr); });
    } else { fallbackCopyText(addr); }
    done();
  }
  function fallbackCopyText(text) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); } catch (e) {}
    document.body.removeChild(ta);
  }
  function renderSupportChains() {
    var grid = $("#supportChainGrid");
    if (!grid || typeof SUPPORT_CHAINS === "undefined") return;
    var t = I18N[lang];
    grid.innerHTML = "";
    SUPPORT_CHAINS.forEach(function (c) {
      var row = document.createElement("div");
      row.className = "chain-row";
      row.setAttribute("data-chain-id", c.id);
      row.innerHTML =
        '<div class="chain-meta">' +
          '<div class="chain-label">' + c.label + '</div>' +
          '<div class="chain-addr">' + c.address + '</div>' +
        '</div>' +
        '<button type="button" class="btn" data-copy-addr="' + c.address + '">' + t.pg_copy_btn + '</button>';
      grid.appendChild(row);
    });
    $all("#supportChainGrid [data-copy-addr]").forEach(function (b) {
      b.addEventListener("click", function () {
        copyAddress(b.getAttribute("data-copy-addr"), b);
      });
    });
  }
  function renderQfBanner() {
    var banner = $("#qfBanner");
    var btn = $("#qfBannerBtn");
    if (!banner || !btn) return;
    var baseUrl = typeof QF_ROUND_URL !== "undefined" ? QF_ROUND_URL : "";
    var baseLabel = typeof QF_ROUND_LABEL !== "undefined" ? QF_ROUND_LABEL : "";
    var url = (typeof window.QF_ROUND_URL_OVERRIDE === "string" ? window.QF_ROUND_URL_OVERRIDE : baseUrl).trim();
    var label = (typeof window.QF_ROUND_LABEL_OVERRIDE === "string" ? window.QF_ROUND_LABEL_OVERRIDE : baseLabel).trim();
    if (url) {
      banner.hidden = false;
      btn.setAttribute("href", url);
      btn.textContent = label || I18N[lang].qf_btn_default;
    } else {
      banner.hidden = true;
      btn.setAttribute("href", "#");
    }
  }
  window.DexFeeCheckUI = { refreshQfBanner: renderQfBanner };

  document.addEventListener("DOMContentLoaded", function () {
    $("#rate").value = BASE_FEE;
    applyReferral();
    applyLang();

    $("#volume").addEventListener("input", update);
    $("#rate").addEventListener("input", update);
    $all("[data-quick]").forEach(function (b) {
      b.addEventListener("click", function () {
        $("#volume").value = b.getAttribute("data-quick");
        update();
      });
    });
    $("#resetRate").addEventListener("click", function () {
      $("#rate").value = BASE_FEE;
      update();
    });
    $("#langToggle").addEventListener("click", function () {
      lang = lang === "en" ? "ja" : "en";
      try { localStorage.setItem("dexfeecheck_lang", lang); } catch (e) {}
      applyLang();
    });
    $("#copyBtn").addEventListener("click", copyCode);
  });
})();
