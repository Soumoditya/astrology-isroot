/* predict-icons.js: premium line icons for the prediction sections.
   One consistent style across every topic: 24x24 viewBox, stroke
   currentColor, stroke-width 1.7, round caps and joins, no fill
   (except tiny accent dots), never emoji. Icons are keyed by the
   label key each prediction item already uses in its module's
   string table, plus "sec_<sectionId>" for section headings and
   "marrWin" for marriage windows. predIcon(key) returns the full
   inline <svg> string, or "" for an unknown key, so a missing icon
   never breaks a render. Colours come from CSS (.pred-ic,
   .pred-sec-ic, .marr-ic, .card-ic), so light/dark mode just works. */
"use strict";
const PRED_ICONS={
/* ---- section headings ---- */
sec_family:'<circle cx="9" cy="8" r="3.4"/><path d="M2.8 19.5c.7-3.2 3.1-5 6.2-5s5.5 1.8 6.2 5"/><circle cx="17" cy="9" r="2.7"/><path d="M16.4 14.7c2.4.4 4.1 1.9 4.7 4.3"/>',
sec_person:'<circle cx="12" cy="8" r="4"/><path d="M4.5 20c1-3.8 4-5.7 7.5-5.7s6.5 1.9 7.5 5.7"/>',
sec_healthcareer:'<path d="M12 20.5C7 16.5 3.5 13.6 3.5 9.9 3.5 7.2 5.6 5.5 7.9 5.5c1.6 0 3.1.9 4.1 2.3C13 6.4 14.5 5.5 16.1 5.5c2.3 0 4.4 1.7 4.4 4.4 0 3.7-3.5 6.6-8.5 10.6Z"/><path d="M6.5 11.8h2.8l1.4-2.4 2 4 1.4-1.6h3.4"/>',
sec_romance:'<path d="M12 20.5C7 16.5 3.5 13.6 3.5 9.9 3.5 7.2 5.6 5.5 7.9 5.5c1.6 0 3.1.9 4.1 2.3C13 6.4 14.5 5.5 16.1 5.5c2.3 0 4.4 1.7 4.4 4.4 0 3.7-3.5 6.6-8.5 10.6Z"/>',
sec_transit:'<circle cx="12" cy="12" r="3.2"/><ellipse cx="12" cy="12" rx="9" ry="3.6"/><circle cx="19.5" cy="8.5" r="1.3"/>',
sec_foreignlegal:'<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17"/><path d="M12 3.5c2.6 2.3 3.9 5.2 3.9 8.5s-1.3 6.2-3.9 8.5c-2.6-2.3-3.9-5.2-3.9-8.5S9.4 5.8 12 3.5Z"/>',
sec_moneyisht:'<ellipse cx="12" cy="6.5" rx="7" ry="3"/><path d="M5 6.5v5c0 1.7 3.1 3 7 3s7-1.3 7-3v-5"/><path d="M5 11.5v5c0 1.7 3.1 3 7 3s7-1.3 7-3v-5"/>',
sec_marriage:'<circle cx="9" cy="13.5" r="5.5"/><circle cx="15.5" cy="11" r="5.5"/><path d="M12 3.5 13.4 5 12 6.5 10.6 5Z"/>',
/* ---- tools ---- */
sec_arudha:'<rect x="4" y="5" width="16" height="14" rx="2"/><circle cx="9" cy="10" r="1.6"/><path d="M4 16.5 9.5 12l3 3 3.5-3.5L20 15.5"/>',
sec_yuddha:'<path d="M7 3.5 17 20.5"/><path d="M17 3.5 7 20.5"/><path d="M4.5 6.5 8.5 4M15.5 4l4 2.5M4.5 17.5 8.5 20M15.5 20l4-2.5"/>',
sec_lalkitab:'<path d="M12 6.5C10 4.8 7.5 4 4 4v13.5c3.5 0 6 .8 8 2.5 2-1.7 4.5-2.5 8-2.5V4c-3.5 0-6 .8-8 2.5Z"/><path d="M12 6.5V20"/>',
sec_kp:'<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M9.3 4v16M14.6 4v16M4 9.3h16M4 14.6h16"/>',
/* ---- family ---- */
famSibExist:'<circle cx="9" cy="8" r="3.4"/><path d="M2.8 19.5c.7-3.2 3.1-5 6.2-5s5.5 1.8 6.2 5"/><circle cx="17" cy="9" r="2.7"/><path d="M16.4 14.7c2.4.4 4.1 1.9 4.7 4.3"/>',
famBirthOrder:'<path d="M12 3.5 21 8l-9 4.5L3 8Z"/><path d="m4.5 12.5 7.5 3.7 7.5-3.7"/><path d="m4.5 16.5 7.5 3.7 7.5-3.7"/>',
famMiscarriage:'<path d="M12 21v-7.5"/><path d="M12 13.5c0-3.5-2.5-5.5-6-5.5 0 3.5 2.5 5.5 6 5.5Z"/><path d="M12 11.5c0-3 2-4.8 5-4.8 0 3-2 4.8-5 4.8Z"/><path d="M12 2.5c1 1.4 1 2.4 0 3.6-1-1.2-1-2.2 0-3.6Z"/>',
famBirthDelay:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
famPregnancy:'<circle cx="10" cy="6.5" r="3"/><path d="M4.5 20c.6-3.4 2.8-5.2 5.5-5.2 1.2 0 2.3.4 3.2 1"/><circle cx="17.5" cy="12.5" r="2.2"/><path d="M15.2 20c.3-2.3 1.2-3.7 2.5-4.3"/>',
famFatherAlive:'<circle cx="12" cy="7.5" r="3.5"/><path d="M5 20.5c.8-3.8 3.6-5.8 7-5.8s6.2 2 7 5.8"/><path d="M12 15.5 10.8 18l1.2 2.5L13.2 18Z"/>',
famMotherAlive:'<circle cx="12" cy="7" r="3.5"/><path d="M8.8 11.3c-1.9 1-3 2.6-3.3 5M15.2 11.3c1.9 1 3 2.6 3.3 5"/><path d="M8.8 14.8 7 20.5h10l-1.8-5.7"/>',
famRelSib:'<circle cx="8" cy="8" r="3"/><circle cx="16.5" cy="9" r="2.4"/><path d="M2.5 19c.6-2.8 2.6-4.4 5.5-4.4 1 0 1.9.2 2.7.6"/><path d="M13.8 15.4c2.2.3 3.9 1.6 4.5 3.9"/><path d="M11.2 9.2h2.4"/>',
famRelMat:'<path d="M12 8.4C10 6.6 8.4 5.2 8.4 3.6c0-1 .8-1.7 1.6-1.7.6 0 1 .3 1.3.8.3-.5.7-.8 1.3-.8.8 0 1.6.7 1.6 1.7 0 1.6-1.6 3-2.2 4.8Z"/><path d="M12 10.5V13"/><path d="M12 13 6.5 17.5M12 13l5.5 4.5"/><circle cx="6.5" cy="19" r="2"/><circle cx="17.5" cy="19" r="2"/>',
famRelPat:'<path d="M12 2.5 16.5 6v3h-9V6Z"/><path d="M12 9v3.5"/><path d="M12 12.5 6.5 17M12 12.5l5.5 4.5"/><circle cx="6.5" cy="18.8" r="2"/><circle cx="17.5" cy="18.8" r="2"/>',
/* ---- the person ---- */
pVastu:'<path d="M4 11.5 12 4l8 7.5"/><path d="M6 10.5V20h12v-9.5"/><circle cx="12" cy="14.5" r="2.6"/><path d="M12 12.6v3.8M10.1 14.5h3.8"/>',
pAppear:'<circle cx="12" cy="12" r="8.5"/><circle cx="9.2" cy="10.5" r=".7" fill="currentColor" stroke="none"/><circle cx="14.8" cy="10.5" r=".7" fill="currentColor" stroke="none"/><path d="M8.5 15c1 1.2 2.2 1.8 3.5 1.8s2.5-.6 3.5-1.8"/>',
pNature:'<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5c3 2.3 3 5.4 0 8.5s-3 6.2 0 8.5"/><circle cx="12" cy="7.8" r="1" fill="currentColor" stroke="none"/><circle cx="12" cy="16.2" r="1" fill="currentColor" stroke="none"/>',
pMind:'<path d="M9.5 20.5v-2.2c-2.3-.8-3.8-2.7-3.8-5.3 0-3.4 2.8-6 6.3-6s6.3 2.6 6.3 6c0 1.9-.9 3.4-2.3 4.4v3.1H9.5Z"/><path d="M12 9.3l.7 1.7 1.7.7-1.7.7-.7 1.7-.7-1.7-1.7-.7 1.7-.7Z"/>',
pSpeech:'<path d="M4 6.5h16v9.5H9.5L5 19.5v-3.5H4Z"/><path d="M8 10.5h8M8 13.2h5"/>',
/* ---- health, study, career ---- */
lblHealthVitality:'<path d="M12 20.5C7 16.5 3.5 13.6 3.5 9.9 3.5 7.2 5.6 5.5 7.9 5.5c1.6 0 3.1.9 4.1 2.3C13 6.4 14.5 5.5 16.1 5.5c2.3 0 4.4 1.7 4.4 4.4 0 3.7-3.5 6.6-8.5 10.6Z"/><path d="M6.5 11.8h2.8l1.4-2.4 2 4 1.4-1.6h3.4"/>',
lblHealthSixth:'<path d="M12 3 5 5.8v5.4c0 4.6 3 7.6 7 9.3 4-1.7 7-4.7 7-9.3V5.8Z"/><path d="M12 9v6M9 12h6"/>',
lblHealthEightTwelve:'<circle cx="12" cy="12" r="8.5"/><path d="M12 8.5v7M8.5 12h7"/>',
lblHealthAfflict:'<path d="M12 4 2.8 19.5h18.4Z"/><path d="M12 10v4.5"/><circle cx="12" cy="17" r=".7" fill="currentColor" stroke="none"/>',
lblStudySubjects:'<path d="M12 6.5C10 4.8 7.5 4 4 4v13.5c3.5 0 6 .8 8 2.5 2-1.7 4.5-2.5 8-2.5V4c-3.5 0-6 .8-8 2.5Z"/><path d="M12 6.5V20"/>',
lblStudyCapacity:'<path d="m2.5 9.5 9.5-4.5 9.5 4.5-9.5 4.5Z"/><path d="M6.5 12v4.5c0 1.5 2.5 2.7 5.5 2.7s5.5-1.2 5.5-2.7V12"/><path d="M21.5 9.5V15"/>',
lblCareerKind:'<rect x="3.5" y="8" width="17" height="11" rx="2"/><path d="M9 8V6.5A1.5 1.5 0 0 1 10.5 5h3A1.5 1.5 0 0 1 15 6.5V8"/><path d="M3.5 12.5h17"/>',
lblCareerJobBusiness:'<path d="M12 21v-6"/><path d="M12 15c0-3-2.5-4.5-5.5-5.5M12 15c0-3 2.5-4.5 5.5-5.5"/><circle cx="5.5" cy="7" r="2"/><circle cx="18.5" cy="7" r="2"/>',
lblCareerDasha:'<circle cx="12" cy="13.5" r="7"/><path d="M12 10v3.5l2.5 1.7"/><path d="M12 2.5l.8 1.8 1.8.8-1.8.8-.8 1.8-.8-1.8-1.8-.8 1.8-.8Z"/>',
/* ---- romance and marriage ---- */
romEarly:'<path d="M10 19.5C6.5 16.5 4 14 4 11c0-2 1.5-3.5 3.3-3.5 1.1 0 2.1.6 2.7 1.5.6-.9 1.6-1.5 2.7-1.5 1.8 0 3.3 1.5 3.3 3.5 0 3-2.5 5.5-6 8.5Z"/><path d="M18.5 8.5c-1.5-1.2-3-2.3-3-3.7 0-.9.7-1.6 1.5-1.6.5 0 1 .3 1.3.7.3-.4.8-.7 1.3-.7.8 0 1.5.7 1.5 1.6 0 1.4-1.5 2.5-2.6 3.7Z"/>',
romOverall:'<path d="M12 20.5C7 16.5 3.5 13.6 3.5 9.9 3.5 7.2 5.6 5.5 7.9 5.5c1.6 0 3.1.9 4.1 2.3C13 6.4 14.5 5.5 16.1 5.5c2.3 0 4.4 1.7 4.4 4.4 0 3.7-3.5 6.6-8.5 10.6Z"/>',
romBenefit:'<path d="M12 20.5C7 16.5 3.5 13.6 3.5 9.9 3.5 7.2 5.6 5.5 7.9 5.5c1.6 0 3.1.9 4.1 2.3C13 6.4 14.5 5.5 16.1 5.5c2.3 0 4.4 1.7 4.4 4.4 0 3.7-3.5 6.6-8.5 10.6Z"/><path d="M8.5 11.8l2.4 2.4 4-4.2"/>',
romLook:'<path d="M2.5 12S6 5.8 12 5.8 21.5 12 21.5 12 18 18.2 12 18.2 2.5 12 2.5 12Z"/><circle cx="12" cy="12" r="3"/>',
romMindset:'<path d="M9.5 20.5v-2.2c-2.3-.8-3.8-2.7-3.8-5.3 0-3.4 2.8-6 6.3-6s6.3 2.6 6.3 6c0 1.9-.9 3.4-2.3 4.4v3.1H9.5Z"/><path d="M12 15.8c-1.7-1.3-2.8-2.3-2.8-3.6 0-.9.7-1.5 1.4-1.5.5 0 1 .3 1.3.7.3-.4.8-.7 1.3-.7.7 0 1.4.6 1.4 1.5 0 1.3-1.1 2.3-2.6 3.6Z"/>',
romInlaws:'<path d="M2.5 11.5 8 6.5l5.5 5"/><path d="M4.5 10v8h7V10"/><path d="M11 13.5 15.5 10l4.5 3.5"/><path d="M13.5 12.5V19h7v-6.5"/>',
romLoveArranged:'<circle cx="9" cy="13.5" r="5.5"/><circle cx="15.5" cy="11" r="5.5"/><path d="M12 3.5 13.4 5 12 6.5 10.6 5Z"/>',
romMeet:'<path d="M12 21.5S5 15.8 5 10.2A7 7 0 0 1 19 10.2C19 15.8 12 21.5 12 21.5Z"/><path d="M12 14.5c-1.9-1.5-3-2.5-3-3.8 0-.9.7-1.5 1.4-1.5.5 0 1 .3 1.3.7.3-.4.8-.7 1.3-.7.7 0 1.4.6 1.4 1.5 0 1.3-1.1 2.3-2.4 3.8Z"/>',
romAfter:'<path d="M4 11.5 12 4l8 7.5"/><path d="M6 10.5V20h12v-9.5"/><path d="M12 17c-1.9-1.5-3-2.5-3-3.8 0-.9.7-1.5 1.4-1.5.5 0 1 .3 1.3.7.3-.4.8-.7 1.3-.7.7 0 1.4.6 1.4 1.5 0 1.3-1.1 2.3-2.4 3.8Z"/>',
romWealth:'<ellipse cx="9" cy="18" rx="6.5" ry="2.8"/><path d="M2.5 18v-2.5M15.5 18v-2.5"/><path d="M8 12.5 12 8.5l3 3 4.5-5"/><path d="M16.5 6.5h3v3"/>',
marrWin:'<rect x="3.5" y="5.5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3.5v4M16 3.5v4"/><path d="M12 17.5c-2.3-1.8-3.7-3-3.7-4.6 0-1 .8-1.8 1.7-1.8.6 0 1.2.3 1.5.8.3-.5.9-.8 1.5-.8.9 0 1.7.8 1.7 1.8 0 1.6-1.4 2.8-2.7 4.6Z"/>',
/* ---- foreign, education, family wealth, legal ---- */
labEduHigher:'<path d="m2.5 9.5 9.5-4.5 9.5 4.5-9.5 4.5Z"/><path d="M6.5 12v4.5c0 1.5 2.5 2.7 5.5 2.7s5.5-1.2 5.5-2.7V12"/><path d="M21.5 9.5V15"/>',
labEduTrouble:'<path d="M12 6.5C10 4.8 7.5 4 4 4v13.5c3.5 0 6 .8 8 2.5 2-1.7 4.5-2.5 8-2.5V4c-3.5 0-6 .8-8 2.5Z"/><path d="M12 6.5V20"/><circle cx="18.5" cy="6" r="3.4"/><path d="M18.5 4.4v1.9M18.5 8.1v.01"/>',
labEduHome:'<path d="M4 11.5 12 4l8 7.5"/><path d="M6 10.5V20h12v-9.5"/><path d="M9.5 15.8c.8-.7 1.7-1 2.5-1s1.7.3 2.5 1V19c-.8-.7-1.7-1-2.5-1s-1.7.3-2.5 1Z"/>',
labPerm:'<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17"/><path d="M12 3.5c2.6 2.3 3.9 5.2 3.9 8.5s-1.3 6.2-3.9 8.5c-2.6-2.3-3.9-5.2-3.9-8.5S9.4 5.8 12 3.5Z"/><path d="M15.5 16.8l2 2 3.5-4"/>',
labTemp:'<path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2Z"/>',
labJourney:'<circle cx="12" cy="12" r="8.5"/><path d="m15.5 8.5-2 5-5 2 2-5Z"/>',
labWealthGet:'<path d="M4 11.5 12 4l8 7.5"/><path d="M6 10.5V20h12v-9.5"/><circle cx="12" cy="14.5" r="2.4"/><path d="M10.9 14.5h2.2"/>',
labWealthTrouble:'<circle cx="10" cy="14" r="6.5"/><path d="M7.5 14h5M10 11.5v5"/><path d="M18 3.5 21.5 9.5h-7Z"/><path d="M18 6.5v2M18 9.3v.01"/>',
labLegalCases:'<path d="M12 4v16M7 20h10"/><path d="M4 7h16"/><path d="M6.5 7 4 13M6.5 7l2.5 6"/><path d="M4 13a2.5 2.5 0 0 0 5 0"/><path d="M17.5 7 15 13M17.5 7l2.5 6"/><path d="M15 13a2.5 2.5 0 0 0 5 0"/>',
labLegalJail:'<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M9 4v16M12 4v16M15 4v16"/>',
labUnknown:'<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5"/><circle cx="12" cy="8" r=".7" fill="currentColor" stroke="none"/>',
/* ---- money and isht ---- */
moneyWealthLabel:'<ellipse cx="12" cy="6.5" rx="7" ry="3"/><path d="M5 6.5v5c0 1.7 3.1 3 7 3s7-1.3 7-3v-5"/><path d="M5 11.5v5c0 1.7 3.1 3 7 3s7-1.3 7-3v-5"/>',
moneyIncomeLabel:'<path d="M12 2.5v2.5M10.5 4 12 2.5 13.5 4"/><rect x="2.5" y="7" width="19" height="11" rx="2"/><circle cx="12" cy="12.5" r="3"/><path d="M6 10.5v.01M18 14.5v.01"/>',
moneySavingLabel:'<rect x="3.5" y="4.5" width="17" height="15" rx="2"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r="1" fill="currentColor" stroke="none"/><path d="M12 8v1.2M12 14.8V16M8 12h1.2M14.8 12H16"/>',
moneySharesLabel:'<path d="M6 4v3M6 13v4"/><rect x="4" y="7" width="4" height="6" rx="1"/><path d="M12 6.5v2M12 13.5V17"/><rect x="10" y="8.5" width="4" height="5" rx="1"/><path d="M18 3v2M18 12v5"/><rect x="16" y="5" width="4" height="7" rx="1"/>',
moneyDashaLabel:'<circle cx="11" cy="13" r="7.5"/><path d="M11 9.5V13l2.5 1.7"/><circle cx="17.5" cy="6.5" r="3"/><path d="M16 6.5h3"/>',
ishtLabel:'<path d="M12 4.5c1.8 2 2.5 4.3 2.5 6.5 0 2.5-1.1 4.5-2.5 4.5S9.5 13.5 9.5 11c0-2.2.7-4.5 2.5-6.5Z"/><path d="M9.5 11C8 9 6 8.2 4 8.5c.3 2.8 2 5 4.5 5.7M14.5 11c1.5-2 3.5-2.8 5.5-2.5-.3 2.8-2 5-4.5 5.7"/><path d="M4 17.5c3 1.8 5 2.5 8 2.5s5-.7 8-2.5"/>'
};
function predIcon(key){
 const inner=key&&PRED_ICONS[key];
 if(!inner)return "";
 return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">'+inner+'</svg>';
}
/* const at top level is not a window property; expose the table so
   predict-all.js can test membership by key. */
window.PRED_ICONS=PRED_ICONS;
