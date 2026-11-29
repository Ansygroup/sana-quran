var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
var __require = /* @__PURE__ */ ((x) => typeof require !== "undefined" ? require : typeof Proxy !== "undefined" ? new Proxy(x, {
  get: (a, b) => (typeof require !== "undefined" ? require : a)[b]
}) : x)(function(x) {
  if (typeof require !== "undefined") return require.apply(this, arguments);
  throw Error('Dynamic require of "' + x + '" is not supported');
});

// cf/dist/worker.js
import p from "node:path";
import c from "node:crypto";
var __create = Object.create;
var __defProp2 = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __require2 = /* @__PURE__ */ ((x) => typeof __require !== "undefined" ? __require : typeof Proxy !== "undefined" ? new Proxy(x, {
  get: /* @__PURE__ */ __name((a, b) => (typeof __require !== "undefined" ? __require : a)[b], "get")
}) : x)(function(x) {
  if (typeof __require !== "undefined") return __require.apply(this, arguments);
  throw Error('Dynamic require of "' + x + '" is not supported');
});
var __esm = /* @__PURE__ */ __name((fn, res, err) => /* @__PURE__ */ __name(function __init() {
  if (err) throw err[0];
  try {
    return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
  } catch (e) {
    throw err = [e], e;
  }
}, "__init"), "__esm");
var __commonJS = /* @__PURE__ */ __name((cb, mod) => /* @__PURE__ */ __name(function __require22() {
  try {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  } catch (e) {
    throw mod = 0, e;
  }
}, "__require2"), "__commonJS");
var __export = /* @__PURE__ */ __name((target, all) => {
  for (var name in all)
    __defProp2(target, name, { get: all[name], enumerable: true });
}, "__export");
var __copyProps = /* @__PURE__ */ __name((to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp2(to, key, { get: /* @__PURE__ */ __name(() => from[key], "get"), enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
}, "__copyProps");
var __toESM = /* @__PURE__ */ __name((mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp2(target, "default", { value: mod, enumerable: true }) : target,
  mod
)), "__toESM");
var __toCommonJS = /* @__PURE__ */ __name((mod) => __copyProps(__defProp2({}, "__esModule", { value: true }), mod), "__toCommonJS");
var node_http_exports = {};
__export(node_http_exports, {
  createServer: /* @__PURE__ */ __name(() => createServer, "createServer"),
  default: /* @__PURE__ */ __name(() => node_http_default, "default")
});
function createServer() {
  return { listen() {
  } };
}
__name(createServer, "createServer");
var node_http_default;
var init_node_http = __esm({
  "stub:node:http"() {
    node_http_default = { createServer };
  }
});
var files_default;
var init_files = __esm({
  "cf/dist/files.json"() {
    files_default = { /* MUSE: embedded data/*.json + quran-uthmani.txt + sw.js stripped here; byte-identical to repo data/ (verified by git blob sha) */ };
  }
});
var public_default;
var init_public = __esm({
  "cf/dist/public.json"() {
    public_default = ["public/app.js", "public/articles/abasa-lesson-640.webp", "public/articles/abasa-lesson.webp", "public/articles/accepted-recitation-640.webp", "public/articles/accepted-recitation.webp", "public/articles/active-listening-640.webp", "public/articles/active-listening.webp", "public/articles/adiyat-horses-640.webp", "public/articles/adiyat-horses.webp", "public/articles/adiyat-when-gratitude-fails-640.webp", "public/articles/adiyat-when-gratitude-fails.webp", "public/articles/adiyat-zalzalah-qariah-shaking-640.webp", "public/articles/adiyat-zalzalah-qariah-shaking.webp", "public/articles/ahqaf-kindness-to-parents-640.webp", "public/articles/ahqaf-kindness-to-parents.webp", "public/articles/ahzab-fath-jumuah-madinah-640.webp", "public/articles/ahzab-fath-jumuah-madinah.webp", "public/articles/ahzab-night-of-fear-640.webp", "public/articles/ahzab-night-of-fear.webp", "public/articles/ahzab-saba-fatir-blessing-640.webp", "public/articles/ahzab-saba-fatir-blessing.webp", "public/articles/ai-recitation-640.webp", "public/articles/ai-recitation.webp", "public/articles/ajza-reading-640.webp", "public/articles/ajza-reading.webp", "public/articles/al-hadid-softening-640.webp", "public/articles/al-hadid-softening.webp", "public/articles/ala-preference-640.webp", "public/articles/ala-preference.webp", "public/articles/ala-purity-before-remembrance-640.webp", "public/articles/ala-purity-before-remembrance.webp", "public/articles/alaq-first-order-640.webp", "public/articles/alaq-first-order.webp", "public/articles/alaq-tyranny-and-prostration-640.webp", "public/articles/alaq-tyranny-and-prostration.webp", "public/articles/anam-ibrahim-argument-640.webp", "public/articles/anam-ibrahim-argument.webp", "public/articles/anam-question-answer-640.webp", "public/articles/anam-question-answer.webp", "public/articles/anbiya-prophets-were-human-640.webp", "public/articles/anbiya-prophets-were-human.webp", "public/articles/anfal-after-badr-640.webp", "public/articles/anfal-after-badr.webp", "public/articles/anfal-ethics-of-victory-640.webp", "public/articles/anfal-ethics-of-victory.webp", "public/articles/anfal-hajj-nasr-struggle-640.webp", "public/articles/anfal-hajj-nasr-struggle.webp", "public/articles/ankabut-fitr-without-trial-640.webp", "public/articles/ankabut-fitr-without-trial.webp", "public/articles/ankabut-rum-luqman-wisdom-640.webp", "public/articles/ankabut-rum-luqman-wisdom.webp", "public/articles/ankabut-weak-house-640.webp", "public/articles/ankabut-weak-house.webp", "public/articles/araf-capability-trust-640.webp", "public/articles/araf-capability-trust.webp", "public/articles/araf-story-of-adam-640.webp", "public/articles/araf-story-of-adam.webp", "public/articles/asbab-books-640.webp", "public/articles/asbab-books.webp", "public/articles/asr-four-verses-640.webp", "public/articles/asr-four-verses.webp", "public/articles/asr-time-budget-method-640.webp", "public/articles/asr-time-budget-method.webp", "public/articles/asr-time-that-shows-640.webp", "public/articles/asr-time-that-shows.webp", "public/articles/at-tur-questions-640.webp", "public/articles/at-tur-questions.webp", "public/articles/ayah-child-640.webp", "public/articles/ayah-child.webp", "public/articles/ayah-count-640.webp", "public/articles/ayah-count.webp", "public/articles/ayah-repeat-640.webp", "public/articles/ayah-repeat.webp", "public/articles/ayat-ahkam-640.webp", "public/articles/ayat-ahkam.webp", "public/articles/ayat-kursi-640.webp", "public/articles/ayat-kursi.webp", "public/articles/ayat-noor-640.webp", "public/articles/ayat-noor.webp", "public/articles/balad-sharh-tin-struggle-640.webp", "public/articles/balad-sharh-tin-struggle.webp", "public/articles/balad-struggle-640.webp", "public/articles/balad-struggle.webp", "public/articles/balad-the-steep-climb-640.webp", "public/articles/balad-the-steep-climb.webp", "public/articles/balagha-start-640.webp", "public/articles/balagha-start.webp", "public/articles/baqarah-end-640.webp", "public/articles/baqarah-end.webp", "public/articles/baqarah-memorize-640.webp", "public/articles/baqarah-memorize.webp", "public/articles/baqarah-week-640.webp", "public/articles/baqarah-week.webp", "public/articles/bayyinah-clear-640.webp", "public/articles/bayyinah-clear.webp", "public/articles/bayyinah-evidence-and-intent-640.webp", "public/articles/bayyinah-evidence-and-intent.webp", "public/articles/bedtime-quran-640.webp", "public/articles/bedtime-quran.webp", "public/articles/before-prayer-640.webp", "public/articles/before-prayer.webp", "public/articles/bookmark-ayah-640.webp", "public/articles/bookmark-ayah.webp", "public/articles/brevity-quran-640.webp", "public/articles/brevity-quran.webp", "public/articles/buruj-ghashiya-alaq-beginning-640.webp", "public/articles/buruj-ghashiya-alaq-beginning.webp", "public/articles/buruj-people-of-the-ditch-640.webp", "public/articles/buruj-people-of-the-ditch.webp", "public/articles/car-quran-640.webp", "public/articles/car-quran.webp", "public/articles/cave-story-640.webp", "public/articles/cave-story.webp", "public/articles/child-hates-reading-640.webp", "public/articles/child-hates-reading.webp", "public/articles/child-progress-640.webp", "public/articles/child-progress.webp", "public/articles/child-reads-alone-640.webp", "public/articles/child-reads-alone.webp", "public/articles/choose-reciter-640.webp", "public/articles/choose-reciter.webp", "public/articles/compare-recitations-640.webp", "public/articles/compare-recitations.webp", "public/articles/daily-reflection-640.webp", "public/articles/daily-reflection.webp", "public/articles/dhariyat-rizq-in-heaven-640.webp", "public/articles/dhariyat-rizq-in-heaven.webp", "public/articles/dhariyat-signs-640.webp", "public/articles/dhariyat-signs.webp", "public/articles/dhariyat-tur-mursalat-wind-640.webp", "public/articles/dhariyat-tur-mursalat-wind.webp", "public/articles/dinner-ayah-640.webp", "public/articles/dinner-ayah.webp", "public/articles/divine-names-640.webp", "public/articles/divine-names.webp", "public/articles/dua-quran-640.webp", "public/articles/dua-quran.webp", "public/articles/duha-comfort-640.webp", "public/articles/duha-comfort.webp", "public/articles/duha-the-morning-returned-640.webp", "public/articles/duha-the-morning-returned.webp", "public/articles/dukhan-smoke-and-night-640.webp", "public/articles/dukhan-smoke-and-night.webp", "public/articles/error-log-640.webp", "public/articles/error-log.webp", "public/articles/fajr-ikram-and-orphan-640.webp", "public/articles/fajr-ikram-and-orphan.webp", "public/articles/fajr-three-stories-640.webp", "public/articles/fajr-three-stories.webp", "public/articles/fajr-ward-640.webp", "public/articles/fajr-ward.webp", "public/articles/falaq-four-evils-640.webp", "public/articles/falaq-four-evils.webp", "public/articles/falaq-night-and-envy-640.webp", "public/articles/falaq-night-and-envy.webp", "public/articles/falaq-protection-640.webp", "public/articles/falaq-protection.webp", "public/articles/family-circle-640.webp", "public/articles/family-circle.webp", "public/articles/family-quiz-640.webp", "public/articles/family-quiz.webp", "public/articles/family-quran-640.webp", "public/articles/family-quran-summer-plan-640.webp", "public/articles/family-quran-summer-plan.webp", "public/articles/family-quran.webp", "public/articles/family-surah-640.webp", "public/articles/family-surah.webp", "public/articles/fath-calm-before-victory-640.webp", "public/articles/fath-calm-before-victory.webp", "public/articles/fath-hujurat-jumuah-manners-640.webp", "public/articles/fath-hujurat-jumuah-manners.webp", "public/articles/fatiha-repeat-640.webp", "public/articles/fatiha-repeat.webp", "public/articles/fatiha-tafsir-640.webp", "public/articles/fatiha-tafsir.webp", "public/articles/fatiha-transitions-praise-to-request-640.webp", "public/articles/fatiha-transitions-praise-to-request.webp", "public/articles/fatir-poverty-of-all-else-640.webp", "public/articles/fatir-poverty-of-all-else.webp", "public/articles/feel-far-640.webp", "public/articles/feel-far.webp", "public/articles/fil-protected-by-unseen-640.webp", "public/articles/fil-protected-by-unseen.webp", "public/articles/fil-story-640.webp", "public/articles/fil-story.webp", "public/articles/first-month-quran-640.webp", "public/articles/first-month-quran.webp", "public/articles/first-mushaf-640.webp", "public/articles/first-mushaf.webp", "public/articles/first-surah-640.webp", "public/articles/first-surah.webp", "public/articles/five-minute-tadabbur-640.webp", "public/articles/five-minute-tadabbur.webp", "public/articles/focus-reading-640.webp", "public/articles/focus-reading.webp", "public/articles/follow-text-640.webp", "public/articles/follow-text.webp", "public/articles/font-ward-640.webp", "public/articles/font-ward.webp", "public/articles/furqan-eight-traits-of-servants-640.webp", "public/articles/furqan-eight-traits-of-servants.webp", "public/articles/furqan-naml-qasas-stories-640.webp", "public/articles/furqan-naml-qasas-stories.webp", "public/articles/fussilat-maarij-infitar-detail-640.webp", "public/articles/fussilat-maarij-infitar-detail.webp", "public/articles/fussilat-words-that-fight-640.webp", "public/articles/fussilat-words-that-fight.webp", "public/articles/ghafir-between-fear-and-call-640.webp", "public/articles/ghafir-between-fear-and-call.webp", "public/articles/ghafir-fussilat-jathiya-hawamim-640.webp", "public/articles/ghafir-fussilat-jathiya-hawamim.webp", "public/articles/ghashiyah-640.webp", "public/articles/ghashiyah-looking-at-creation-640.webp", "public/articles/ghashiyah-looking-at-creation.webp", "public/articles/ghashiyah.webp", "public/articles/grammar-basics-640.webp", "public/articles/grammar-basics.webp", "public/articles/grandparents-quran-640.webp", "public/articles/grandparents-quran.webp", "public/articles/group-circle-640.webp", "public/articles/group-circle.webp", "public/articles/hadid-hashr-taghabun-tasbih-640.webp", "public/articles/hadid-hashr-taghabun-tasbih.webp", "public/articles/hadid-light-in-crowd-640.webp", "public/articles/hadid-light-in-crowd.webp", "public/articles/hadith-qudsi-640.webp", "public/articles/hadith-qudsi.webp", "public/articles/hajj-guide-call-of-ibrahim-640.webp", "public/articles/hajj-guide-call-of-ibrahim.webp", "public/articles/hajj-sajdah-inshiqaq-prostration-640.webp", "public/articles/hajj-sajdah-inshiqaq-prostration.webp", "public/articles/haqqah-mutaffifin-nas-bad-deeds-640.webp", "public/articles/haqqah-mutaffifin-nas-bad-deeds.webp", "public/articles/haqqah-nuh-abasa-mercy-640.webp", "public/articles/haqqah-nuh-abasa-mercy.webp", "public/articles/hashr-last-verses-names-640.webp", "public/articles/hashr-last-verses-names.webp", "public/articles/hashr-names-640.webp", "public/articles/hashr-names.webp", "public/articles/headphones-listening-640.webp", "public/articles/headphones-listening.webp", "public/articles/hijr-answer-to-mockery-640.webp", "public/articles/hijr-answer-to-mockery.webp", "public/articles/hijr-q-buruj-preservation-640.webp", "public/articles/hijr-q-buruj-preservation.webp", "public/articles/home-reading-corner-640.webp", "public/articles/home-reading-corner.webp", "public/articles/housework-recitation-640.webp", "public/articles/housework-recitation.webp", "public/articles/hud-guide-steadfastness-640.webp", "public/articles/hud-guide-steadfastness.webp", "public/articles/hud-haqqah-qiyamah-end-640.webp", "public/articles/hud-haqqah-qiyamah-end.webp", "public/articles/hujurat-manners-640.webp", "public/articles/hujurat-manners.webp", "public/articles/hujurat-verify-before-judge-640.webp", "public/articles/hujurat-verify-before-judge.webp", "public/articles/humazah-takathur-qadr-weight-640.webp", "public/articles/humazah-takathur-qadr-weight.webp", "public/articles/humazah-wealth-640.webp", "public/articles/humazah-wealth.webp", "public/articles/ibrahim-good-word-tree-640.webp", "public/articles/ibrahim-good-word-tree.webp", "public/articles/ibrahim-prayer-family-640.webp", "public/articles/ibrahim-prayer-family.webp", "public/articles/ikhlas-pure-monotheism-640.webp", "public/articles/ikhlas-pure-monotheism.webp", "public/articles/ikhlas-third-640.webp", "public/articles/ikhlas-third.webp", "public/articles/infitar-secrets-laid-bare-640.webp", "public/articles/infitar-secrets-laid-bare.webp", "public/articles/insan-feeding-640.webp", "public/articles/insan-feeding.webp", "public/articles/insan-preferring-others-640.webp", "public/articles/insan-preferring-others.webp", "public/articles/inshiqaq-labor-that-meets-640.webp", "public/articles/inshiqaq-labor-that-meets.webp", "public/articles/isra-anbiya-bayyinah-israel-640.webp", "public/articles/isra-anbiya-bayyinah-israel.webp", "public/articles/isra-furqan-anbiya-prophets-640.webp", "public/articles/isra-furqan-anbiya-prophets.webp", "public/articles/isra-guide-ten-commands-640.webp", "public/articles/isra-guide-ten-commands.webp", "public/articles/istiaadha-640.webp", "public/articles/istiaadha.webp", "public/articles/istighfar-forms-quran-640.webp", "public/articles/istighfar-forms-quran.webp", "public/articles/jathiya-kneeling-nations-640.webp", "public/articles/jathiya-kneeling-nations.webp", "public/articles/jinn-ala-sharh-light-after-640.webp", "public/articles/jinn-ala-sharh-light-after.webp", "public/articles/jinn-hearing-the-quran-640.webp", "public/articles/jinn-hearing-the-quran.webp", "public/articles/jumuah-work-and-prayer-640.webp", "public/articles/jumuah-work-and-prayer.webp", "public/articles/juz-amma-memorization-six-months-640.webp", "public/articles/juz-amma-memorization-six-months.webp", "public/articles/juz-amma-night-640.webp", "public/articles/juz-amma-night.webp", "public/articles/juz-amma-plan-640.webp", "public/articles/juz-amma-plan.webp", "public/articles/kafirun-clear-separation-640.webp", "public/articles/kafirun-clear-separation.webp", "public/articles/kafirun-ethics-of-disagreement-640.webp", "public/articles/kafirun-ethics-of-disagreement.webp", "public/articles/kafirun-falaq-ikhlas-protection-640.webp", "public/articles/kafirun-falaq-ikhlas-protection.webp", "public/articles/kafirun-freedom-640.webp", "public/articles/kafirun-freedom.webp", "public/articles/kahf-friday-640.webp", "public/articles/kahf-friday.webp", "public/articles/kawthar-abundance-640.webp", "public/articles/kawthar-abundance.webp", "public/articles/kawthar-the-abundance-640.webp", "public/articles/kawthar-the-abundance.webp", "public/articles/khatm-plan-640.webp", "public/articles/khatm-plan.webp", "public/articles/khushu-start-640.webp", "public/articles/khushu-start.webp", "public/articles/kids-notebook-640.webp", "public/articles/kids-notebook.webp", "public/articles/kids-short-surahs-640.webp", "public/articles/kids-short-surahs.webp", "public/articles/layl-giving-in-secret-640.webp", "public/articles/layl-giving-in-secret.webp", "public/articles/layl-quraysh-kawthar-abundance-640.webp", "public/articles/layl-quraysh-kawthar-abundance.webp", "public/articles/learn-without-arabic-640.webp", "public/articles/learn-without-arabic.webp", "public/articles/listen-intention-640.webp", "public/articles/listen-intention.webp", "public/articles/listen-night-640.webp", "public/articles/listen-night.webp", "public/articles/listen-tafsir-after-recitation-640.webp", "public/articles/listen-tafsir-after-recitation.webp", "public/articles/listen-to-memorize-640.webp", "public/articles/listen-to-memorize.webp", "public/articles/listen-translation-640.webp", "public/articles/listen-translation.webp", "public/articles/listen-with-headphones-safety-640.webp", "public/articles/listen-with-headphones-safety.webp", "public/articles/listen-working-640.webp", "public/articles/listen-working.webp", "public/articles/listening-headphones-640.webp", "public/articles/listening-headphones.webp", "public/articles/listening-in-prayer-behind-imam-640.webp", "public/articles/listening-in-prayer-behind-imam.webp", "public/articles/long-ayah-memory-640.webp", "public/articles/long-ayah-memory.webp", "public/articles/long-surah-640.webp", "public/articles/long-surah.webp", "public/articles/longest-ayah-640.webp", "public/articles/longest-ayah.webp", "public/articles/luqman-advice-640.webp", "public/articles/luqman-advice.webp", "public/articles/luqman-gratitude-and-patience-640.webp", "public/articles/luqman-gratitude-and-patience.webp", "public/articles/maarij-jinn-muddaththir-worship-640.webp", "public/articles/maarij-jinn-muddaththir-worship.webp", "public/articles/maarij-salah-that-shapes-640.webp", "public/articles/maarij-salah-that-shapes.webp", "public/articles/madd-rules-640.webp", "public/articles/madd-rules.webp", "public/articles/maidah-covenants-and-table-640.webp", "public/articles/maidah-covenants-and-table.webp", "public/articles/maidah-nur-mujadala-family-law-640.webp", "public/articles/maidah-nur-mujadala-family-law.webp", "public/articles/makharij-practice-640.webp", "public/articles/makharij-practice.webp", "public/articles/makki-madani-640.webp", "public/articles/makki-madani.webp", "public/articles/maryam-mihrab-640.webp", "public/articles/maryam-mihrab.webp", "public/articles/maryam-seclusion-and-word-640.webp", "public/articles/maryam-seclusion-and-word.webp", "public/articles/masad-lasting-work-640.webp", "public/articles/masad-lasting-work.webp", "public/articles/masad-personal-feud-640.webp", "public/articles/masad-personal-feud.webp", "public/articles/masad-when-kin-cut-off-640.webp", "public/articles/masad-when-kin-cut-off.webp", "public/articles/masad-yasin-ikhlas-intent-640.webp", "public/articles/masad-yasin-ikhlas-intent.webp", "public/articles/maun-imran-takwir-sincerity-640.webp", "public/articles/maun-imran-takwir-sincerity.webp", "public/articles/maun-neighborly-help-640.webp", "public/articles/maun-neighborly-help.webp", "public/articles/maun-obligation-640.webp", "public/articles/maun-obligation.webp", "public/articles/maun-small-kindnesses-640.webp", "public/articles/maun-small-kindnesses.webp", "public/articles/meaning-first-640.webp", "public/articles/meaning-first.webp", "public/articles/memorize-break-640.webp", "public/articles/memorize-break.webp", "public/articles/memorize-meaning-640.webp", "public/articles/memorize-meaning.webp", "public/articles/memorize-thirty-640.webp", "public/articles/memorize-thirty.webp", "public/articles/metaphor-quran-640.webp", "public/articles/metaphor-quran.webp", "public/articles/monthly-goal-640.webp", "public/articles/monthly-goal.webp", "public/articles/morning-listen-640.webp", "public/articles/morning-listen.webp", "public/articles/mosque-recitation-640.webp", "public/articles/mosque-recitation.webp", "public/articles/muddaththir-cover-and-warning-640.webp", "public/articles/muddaththir-cover-and-warning.webp", "public/articles/mufassir-tools-640.webp", "public/articles/mufassir-tools.webp", "public/articles/muhammad-change-not-excuse-640.webp", "public/articles/muhammad-change-not-excuse.webp", "public/articles/muhammad-waqiah-mumtahana-steadfast-640.webp", "public/articles/muhammad-waqiah-mumtahana-steadfast.webp", "public/articles/muhkam-640.webp", "public/articles/muhkam.webp", "public/articles/mujadala-hearing-the-complaint-640.webp", "public/articles/mujadala-hearing-the-complaint.webp", "public/articles/mujadala-talaq-tahrim-homes-640.webp", "public/articles/mujadala-talaq-tahrim-homes.webp", "public/articles/mulk-night-640.webp", "public/articles/mulk-night.webp", "public/articles/mulk-sky-640.webp", "public/articles/mulk-sky.webp", "public/articles/muminun-guide-creation-to-resurrection-640.webp", "public/articles/muminun-guide-creation-to-resurrection.webp", "public/articles/muminun-seven-traits-640.webp", "public/articles/muminun-seven-traits.webp", "public/articles/muminun-shuara-saffat-prophets-640.webp", "public/articles/muminun-shuara-saffat-prophets.webp", "public/articles/mumtahana-loyalty-and-boundaries-640.webp", "public/articles/mumtahana-loyalty-and-boundaries.webp", "public/articles/munafiqun-speaking-with-one-tongue-640.webp", "public/articles/munafiqun-speaking-with-one-tongue.webp", "public/articles/munafiqun-speech-640.webp", "public/articles/munafiqun-speech.webp", "public/articles/mursalat-repeated-question-640.webp", "public/articles/mursalat-repeated-question.webp", "public/articles/musa-story-repetition-640.webp", "public/articles/musa-story-repetition.webp", "public/articles/mushaf-edition-640.webp", "public/articles/mushaf-edition.webp", "public/articles/mushaf-handling-640.webp", "public/articles/mushaf-handling.webp", "public/articles/mutaffifin-scale-640.webp", "public/articles/mutaffifin-scale.webp", "public/articles/mutaffifin-takathur-humazah-wealth-640.webp", "public/articles/mutaffifin-takathur-humazah-wealth.webp", "public/articles/muzzammil-night-640.webp", "public/articles/muzzammil-night.webp", "public/articles/naba-question-640.webp", "public/articles/naba-question.webp", "public/articles/nahl-reading-blessings-640.webp", "public/articles/nahl-reading-blessings.webp", "public/articles/nahl-three-commands-640.webp", "public/articles/nahl-three-commands.webp", "public/articles/najm-naziat-mumtahana-loyalty-640.webp", "public/articles/najm-naziat-mumtahana-loyalty.webp", "public/articles/najm-takwir-inshiqaq-scenes-640.webp", "public/articles/najm-takwir-inshiqaq-scenes.webp", "public/articles/najm-your-effort-alone-640.webp", "public/articles/najm-your-effort-alone.webp", "public/articles/naml-hoopoeia-queen-640.webp", "public/articles/naml-hoopoeia-queen.webp", "public/articles/naml-kingdom-under-order-640.webp", "public/articles/naml-kingdom-under-order.webp", "public/articles/nas-whisper-640.webp", "public/articles/nas-whisper-in-chests-640.webp", "public/articles/nas-whisper-in-chests.webp", "public/articles/nas-whisper.webp", "public/articles/nasr-victory-640.webp", "public/articles/nasr-victory.webp", "public/articles/naziat-abasa-qalam-accountability-640.webp", "public/articles/naziat-abasa-qalam-accountability.webp", "public/articles/naziat-oaths-and-pharaoh-640.webp", "public/articles/naziat-oaths-and-pharaoh.webp", "public/articles/night-prayer-640.webp", "public/articles/night-prayer.webp", "public/articles/nisa-inheritance-fairness-640.webp", "public/articles/nisa-inheritance-fairness.webp", "public/articles/nisa-maidah-anam-foundations-640.webp", "public/articles/nisa-maidah-anam-foundations.webp", "public/articles/nisa-protection-of-the-weak-640.webp", "public/articles/nisa-protection-of-the-weak.webp", "public/articles/noon-rules-640.webp", "public/articles/noon-rules.webp", "public/articles/nuh-dawa-in-secret-640.webp", "public/articles/nuh-dawa-in-secret.webp", "public/articles/nuh-patience-640.webp", "public/articles/nuh-patience.webp", "public/articles/numbers-caution-640.webp", "public/articles/numbers-caution.webp", "public/articles/nur-home-etiquette-640.webp", "public/articles/nur-home-etiquette.webp", "public/articles/nur-saff-nasr-light-victory-640.webp", "public/articles/nur-saff-nasr-light-victory.webp", "public/articles/one-surah-loop-640.webp", "public/articles/one-surah-loop.webp", "public/articles/parables-640.webp", "public/articles/parables.webp", "public/articles/partner-memorization-640.webp", "public/articles/partner-memorization.webp", "public/articles/phone-vs-mushaf-640.webp", "public/articles/phone-vs-mushaf.webp", "public/articles/pocket-reading-640.webp", "public/articles/pocket-reading.webp", "public/articles/points-system-640.webp", "public/articles/points-system.webp", "public/articles/pray-memorized-640.webp", "public/articles/pray-memorized.webp", "public/articles/prayer-slips-640.webp", "public/articles/prayer-slips.webp", "public/articles/q-argument-for-resurrection-640.webp", "public/articles/q-argument-for-resurrection.webp", "public/articles/qadr-night-640.webp", "public/articles/qadr-night.webp", "public/articles/qalam-muddaththir-muzzammil-writing-640.webp", "public/articles/qalam-muddaththir-muzzammil-writing.webp", "public/articles/qalam-oath-640.webp", "public/articles/qalam-oath.webp", "public/articles/qamar-easy-memorization-640.webp", "public/articles/qamar-easy-memorization.webp", "public/articles/qamar-refrain-heavy-breaks-640.webp", "public/articles/qamar-refrain-heavy-breaks.webp", "public/articles/qariah-scale-640.webp", "public/articles/qariah-scale.webp", "public/articles/qariah-scaled-deeds-640.webp", "public/articles/qariah-scaled-deeds.webp", "public/articles/qasas-mother-heart-640.webp", "public/articles/qasas-mother-heart.webp", "public/articles/qiraat-intro-640.webp", "public/articles/qiraat-intro.webp", "public/articles/qiyamah-guide-hearing-the-quran-640.webp", "public/articles/qiyamah-guide-hearing-the-quran.webp", "public/articles/quiet-nook-640.webp", "public/articles/quiet-nook.webp", "public/articles/quotation-quran-640.webp", "public/articles/quotation-quran.webp", "public/articles/quran-circle-for-children-640.webp", "public/articles/quran-circle-for-children.webp", "public/articles/quran-corner-640.webp", "public/articles/quran-corner.webp", "public/articles/quran-exams-640.webp", "public/articles/quran-exams.webp", "public/articles/quran-names-640.webp", "public/articles/quran-names.webp", "public/articles/quran-oaths-640.webp", "public/articles/quran-oaths.webp", "public/articles/quran-podcast-640.webp", "public/articles/quran-podcast.webp", "public/articles/quran-radio-640.webp", "public/articles/quran-radio.webp", "public/articles/quran-reading-640.webp", "public/articles/quran-reading.webp", "public/articles/quran-stories-640.webp", "public/articles/quran-stories.webp", "public/articles/quran-with-elderly-parents-640.webp", "public/articles/quran-with-elderly-parents.webp", "public/articles/quraysh-journey-640.webp", "public/articles/quraysh-journey.webp", "public/articles/quraysh-security-first-640.webp", "public/articles/quraysh-security-first.webp", "public/articles/raad-foam-and-gold-640.webp", "public/articles/raad-foam-and-gold.webp", "public/articles/raad-ibrahim-hijr-signs-640.webp", "public/articles/raad-ibrahim-hijr-signs.webp", "public/articles/raad-thunder-calm-640.webp", "public/articles/raad-thunder-calm.webp", "public/articles/rahman-balance-640.webp", "public/articles/rahman-balance.webp", "public/articles/ramadan-family-640.webp", "public/articles/ramadan-family.webp", "public/articles/ramadan-khatm-640.webp", "public/articles/ramadan-khatm.webp", "public/articles/ramadan-revision-640.webp", "public/articles/ramadan-revision.webp", "public/articles/reading-buddy-640.webp", "public/articles/reading-buddy.webp", "public/articles/reading-tempo-640.webp", "public/articles/reading-tempo.webp", "public/articles/rebuild-listening-habit-after-break-640.webp", "public/articles/rebuild-listening-habit-after-break.webp", "public/articles/recitation-mistakes-640.webp", "public/articles/recitation-mistakes.webp", "public/articles/recitation-speed-640.webp", "public/articles/recitation-speed.webp", "public/articles/recitations-differ-640.webp", "public/articles/recitations-differ.webp", "public/articles/reciting-stage-640.webp", "public/articles/reciting-stage.webp", "public/articles/resume-break-640.webp", "public/articles/resume-break.webp", "public/articles/review-by-writing-from-memory-640.webp", "public/articles/review-by-writing-from-memory.webp", "public/articles/review-schedule-three-parts-640.webp", "public/articles/review-schedule-three-parts.webp", "public/articles/review-weekly-640.webp", "public/articles/review-weekly.webp", "public/articles/revise-by-ear-640.webp", "public/articles/revise-by-ear.webp", "public/articles/revise-night-640.webp", "public/articles/revise-night.webp", "public/articles/revision-by-phone-with-partner-640.webp", "public/articles/revision-by-phone-with-partner.webp", "public/articles/revision-desk-640.webp", "public/articles/revision-desk.webp", "public/articles/revision-overload-640.webp", "public/articles/revision-overload.webp", "public/articles/rum-fatir-saba-creation-signs-640.webp", "public/articles/rum-fatir-saba-creation-signs.webp", "public/articles/rum-promise-before-happened-640.webp", "public/articles/rum-promise-before-happened.webp", "public/articles/saba-thankfulness-or-denial-640.webp", "public/articles/saba-thankfulness-or-denial.webp", "public/articles/sad-ahqaf-mursalat-preaching-640.webp", "public/articles/sad-ahqaf-mursalat-preaching.webp", "public/articles/sad-patience-that-answers-640.webp", "public/articles/sad-patience-that-answers.webp", "public/articles/sad-q-qiyamah-letters-640.webp", "public/articles/sad-q-qiyamah-letters.webp", "public/articles/saff-tahrim-taghabun-truth-640.webp", "public/articles/saff-tahrim-taghabun-truth.webp", "public/articles/saffat-sequences-of-straight-lines-640.webp", "public/articles/saffat-sequences-of-straight-lines.webp", "public/articles/saffat-submission-640.webp", "public/articles/saffat-submission.webp", "public/articles/sajdah-dukhan-qadr-revelation-640.webp", "public/articles/sajdah-dukhan-qadr-revelation.webp", "public/articles/sajdah-night-reading-640.webp", "public/articles/sajdah-night-reading.webp", "public/articles/screen-mushaf-640.webp", "public/articles/screen-mushaf.webp", "public/articles/shams-layl-infitar-oaths-640.webp", "public/articles/shams-layl-infitar-oaths.webp", "public/articles/shams-seven-oaths-and-soul-640.webp", "public/articles/shams-seven-oaths-and-soul.webp", "public/articles/shams-tyranny-of-small-steps-640.webp", "public/articles/shams-tyranny-of-small-steps.webp", "public/articles/sharh-expansion-640.webp", "public/articles/sharh-expansion.webp", "public/articles/shuara-poets-and-message-640.webp", "public/articles/shuara-poets-and-message.webp", "public/articles/shuara-refrain-640.webp", "public/articles/shuara-refrain.webp", "public/articles/shura-six-verses-of-counsel-640.webp", "public/articles/shura-six-verses-of-counsel.webp", "public/articles/shura-zukhruf-dukhan-hawamim-640.webp", "public/articles/shura-zukhruf-dukhan-hawamim.webp", "public/articles/siblings-rivalry-640.webp", "public/articles/siblings-rivalry.webp", "public/articles/silent-loud-640.webp", "public/articles/silent-loud.webp", "public/articles/similar-verses-640.webp", "public/articles/similar-verses.webp", "public/articles/stop-memorizing-and-consolidate-640.webp", "public/articles/stop-memorizing-and-consolidate.webp", "public/articles/structure-marks-640.webp", "public/articles/structure-marks.webp", "public/articles/study-and-search-640.webp", "public/articles/study-and-search.webp", "public/articles/study-desk-640.webp", "public/articles/study-desk.webp", "public/articles/surah-directory-640.webp", "public/articles/surah-directory.webp", "public/articles/surah-names-640.webp", "public/articles/surah-names.webp", "public/articles/surah-order-640.webp", "public/articles/surah-order.webp", "public/articles/tadabbur-notebook-640.webp", "public/articles/tadabbur-notebook.webp", "public/articles/tadabbur-questions-640.webp", "public/articles/tadabbur-questions.webp", "public/articles/tadabbur-signs-640.webp", "public/articles/tadabbur-signs.webp", "public/articles/tafsir-reading-640.webp", "public/articles/tafsir-reading.webp", "public/articles/tafsir-translation-640.webp", "public/articles/tafsir-translation.webp", "public/articles/tafsir-types-640.webp", "public/articles/tafsir-types.webp", "public/articles/taghabun-day-of-mutual-loss-640.webp", "public/articles/taghabun-day-of-mutual-loss.webp", "public/articles/taha-speaking-to-power-640.webp", "public/articles/taha-speaking-to-power.webp", "public/articles/tahrim-houses-that-do-not-guard-640.webp", "public/articles/tahrim-houses-that-do-not-guard.webp", "public/articles/tajweed-basics-640.webp", "public/articles/tajweed-basics.webp", "public/articles/tajweed-kids-640.webp", "public/articles/tajweed-kids.webp", "public/articles/tajweed-mushaf-640.webp", "public/articles/tajweed-mushaf.webp", "public/articles/tajweed-raa-640.webp", "public/articles/tajweed-raa.webp", "public/articles/takathur-multiply-640.webp", "public/articles/takathur-multiply.webp", "public/articles/takwir-folding-640.webp", "public/articles/takwir-folding.webp", "public/articles/talaq-protecting-after-separation-640.webp", "public/articles/talaq-protecting-after-separation.webp", "public/articles/talaq-trust-640.webp", "public/articles/talaq-trust.webp", "public/articles/tariq-guidance-640.webp", "public/articles/tariq-guidance.webp", "public/articles/tariq-star-640.webp", "public/articles/tariq-star.webp", "public/articles/tariq-the-secret-return-640.webp", "public/articles/tariq-the-secret-return.webp", "public/articles/tawbah-munafiqun-saff-honesty-640.webp", "public/articles/tawbah-munafiqun-saff-honesty.webp", "public/articles/tawbah-three-who-waited-640.webp", "public/articles/tawbah-three-who-waited.webp", "public/articles/teen-quran-640.webp", "public/articles/teen-quran.webp", "public/articles/thirty-nights-640.webp", "public/articles/thirty-nights.webp", "public/articles/tin-oath-640.webp", "public/articles/tin-oath.webp", "public/articles/tin-shape-and-descent-640.webp", "public/articles/tin-shape-and-descent.webp", "public/articles/toddler-quran-640.webp", "public/articles/toddler-quran.webp", "public/articles/translation-books-640.webp", "public/articles/translation-books.webp", "public/articles/translation-meaning-640.webp", "public/articles/translation-meaning.webp", "public/articles/travel-ward-640.webp", "public/articles/travel-ward.webp", "public/articles/tur-under-our-eyes-640.webp", "public/articles/tur-under-our-eyes.webp", "public/articles/two-pages-640.webp", "public/articles/two-pages.webp", "public/articles/uthmani-script-640.webp", "public/articles/uthmani-script.webp", "public/articles/verify-tafsir-640.webp", "public/articles/verify-tafsir.webp", "public/articles/walk-review-640.webp", "public/articles/walk-review.webp", "public/articles/waqf-basics-640.webp", "public/articles/waqf-basics.webp", "public/articles/waqf-marks-640.webp", "public/articles/waqf-marks.webp", "public/articles/waqiah-three-classes-endings-640.webp", "public/articles/waqiah-three-classes-endings.webp", "public/articles/waqiah-wealth-640.webp", "public/articles/waqiah-wealth.webp", "public/articles/whole-juz-640.webp", "public/articles/whole-juz.webp", "public/articles/working-mother-ward-640.webp", "public/articles/working-mother-ward.webp", "public/articles/writing-memory-640.webp", "public/articles/writing-memory.webp", "public/articles/yasin-road-640.webp", "public/articles/yasin-road.webp", "public/articles/yunus-delay-before-punishment-640.webp", "public/articles/yunus-delay-before-punishment.webp", "public/articles/yunus-hud-yusuf-prophets-640.webp", "public/articles/yunus-hud-yusuf-prophets.webp", "public/articles/yunus-one-believing-town-640.webp", "public/articles/yunus-one-believing-town.webp", "public/articles/yusuf-dialogue-builds-story-640.webp", "public/articles/yusuf-dialogue-builds-story.webp", "public/articles/yusuf-well-640.webp", "public/articles/yusuf-well.webp", "public/articles/zalzalah-quake-640.webp", "public/articles/zalzalah-quake.webp", "public/articles/zalzalah-weight-of-a-speck-640.webp", "public/articles/zalzalah-weight-of-a-speck.webp", "public/articles/zukhruf-gold-that-deceives-640.webp", "public/articles/zukhruf-gold-that-deceives.webp", "public/articles/zukhruf-jathiya-ahqaf-fate-640.webp", "public/articles/zukhruf-jathiya-ahqaf-fate.webp", "public/articles/zumar-ghafir-shura-rulership-640.webp", "public/articles/zumar-ghafir-shura-rulership.webp", "public/articles/zumar-hope-640.webp", "public/articles/zumar-hope.webp", "public/articles/zumar-scenes-of-the-day-640.webp", "public/articles/zumar-scenes-of-the-day.webp", "public/favicon.svg", "public/fonts/OFL-amiriquran.txt", "public/fonts/OFL-ibmplexsansarabic.txt", "public/fonts/plex-400-arabic.woff2", "public/fonts/plex-400-latin.woff2", "public/fonts/plex-500-arabic.woff2", "public/fonts/plex-500-latin.woff2", "public/fonts/plex-600-arabic.woff2", "public/fonts/plex-600-latin.woff2", "public/fonts/plex-700-arabic.woff2", "public/fonts/plex-700-latin.woff2", "public/fonts/quran-arabic.woff2", "public/googleb789508316de731f.html", "public/hero-quran-900.webp", "public/hero-quran.webp", "public/style.css", "public/vendor/monetag/sw-3nbf4-original.js", "public/vendor/monetag/sw-original.js"];
  }
});
var node_fs_exports = {};
__export(node_fs_exports, {
  default: /* @__PURE__ */ __name(() => node_fs_default, "default"),
  existsSync: /* @__PURE__ */ __name(() => existsSync, "existsSync"),
  readFileSync: /* @__PURE__ */ __name(() => readFileSync, "readFileSync"),
  statSync: /* @__PURE__ */ __name(() => statSync, "statSync")
});
function readFileSync(p2, enc) {
  const v = get(p2);
  if (v === void 0) {
    const e = new Error("ENOENT: " + p2);
    e.code = "ENOENT";
    throw e;
  }
  return enc ? v : Buffer.from(v);
}
__name(readFileSync, "readFileSync");
function existsSync(p2) {
  return has(p2);
}
__name(existsSync, "existsSync");
function statSync(p2) {
  return { isFile: /* @__PURE__ */ __name(() => has(p2), "isFile") };
}
__name(statSync, "statSync");
var pub;
var rel;
var get;
var has;
var node_fs_default;
var init_node_fs = __esm({
  "stub:node:fs"() {
    init_files();
    init_public();
    pub = new Set(public_default);
    rel = /* @__PURE__ */ __name((p2) => String(p2).replace(/\\/g, "/").replace(/^.*?\/((?:data|public)\/.+)$/, "$1"), "rel");
    get = /* @__PURE__ */ __name((p2) => files_default[rel(p2)], "get");
    has = /* @__PURE__ */ __name((p2) => get(p2) !== void 0 || pub.has(rel(p2)), "has");
    node_fs_default = { readFileSync, existsSync, statSync };
  }
});
var node_path_exports = {};
__export(node_path_exports, {
  basename: /* @__PURE__ */ __name(() => basename, "basename"),
  default: /* @__PURE__ */ __name(() => node_path_default, "default"),
  dirname: /* @__PURE__ */ __name(() => dirname, "dirname"),
  extname: /* @__PURE__ */ __name(() => extname, "extname"),
  join: /* @__PURE__ */ __name(() => join, "join"),
  resolve: /* @__PURE__ */ __name(() => resolve, "resolve"),
  sep: /* @__PURE__ */ __name(() => sep, "sep")
});
var node_path_default;
var join;
var resolve;
var extname;
var sep;
var basename;
var dirname;
var init_node_path = __esm({
  "stub:node:path"() {
    node_path_default = p;
    join = p.join;
    resolve = p.resolve;
    extname = p.extname;
    sep = p.sep;
    basename = p.basename;
    dirname = p.dirname;
  }
});
var node_zlib_exports = {};
__export(node_zlib_exports, {
  default: /* @__PURE__ */ __name(() => node_zlib_default, "default"),
  gzipSync: /* @__PURE__ */ __name(() => gzipSync, "gzipSync")
});
function gzipSync(b) {
  return b;
}
__name(gzipSync, "gzipSync");
var node_zlib_default;
var init_node_zlib = __esm({
  "stub:node:zlib"() {
    node_zlib_default = { gzipSync };
  }
});
var node_crypto_exports = {};
__export(node_crypto_exports, {
  createHash: /* @__PURE__ */ __name(() => createHash, "createHash"),
  default: /* @__PURE__ */ __name(() => node_crypto_default, "default"),
  timingSafeEqual: /* @__PURE__ */ __name(() => timingSafeEqual, "timingSafeEqual")
});
var node_crypto_default;
var timingSafeEqual;
var createHash;
var init_node_crypto = __esm({
  "stub:node:crypto"() {
    node_crypto_default = c;
    timingSafeEqual = c.timingSafeEqual;
    createHash = c.createHash;
  }
});
/* MUSE: require_ayat_pages module (data/ayat-pages.json) stripped */
/* MUSE: require_server module (repo server.js, bundled) omitted here; identical in logic to repo server.js */
var import_server = __toESM(require_server());
var { handleRequest } = import_server.default;
var worker_default = {
  async fetch(request, env) {
    const url = new URL(request.url);
    const req = { url: url.pathname + url.search, method: request.method, headers: { host: url.host, "x-forwarded-proto": url.protocol.replace(":", ""), "accept-encoding": "" } };
    for (const [k, v] of request.headers) if (k !== "accept-encoding") req.headers[k] = v;
    return new Promise((resolve2) => {
      let status = 200, headers = {}, done = false;
      const res = {
        headersSent: false,
        writeHead(s, h) {
          status = s;
          headers = { ...headers, ...h || {} };
          this.headersSent = true;
          return this;
        },
        setHeader(k, v) {
          headers[k] = v;
        },
        end(body) {
          if (done) return;
          done = true;
          delete headers["Content-Length"];
          const nobody = [204, 304].includes(status) || request.method === "HEAD";
          resolve2(new Response(nobody ? null : body, { status, headers }));
        }
      };
      Promise.resolve(handleRequest(req, res)).catch((e) => {
        console.error(e);
        if (!done) {
          done = true;
          resolve2(new Response("error", { status: 500 }));
        }
      });
    });
  }
};
export {
  worker_default as default
};
//# sourceMappingURL=worker.js.map
