// Sirf is file mein details badlo. Quotes "..." aur comma , mat hatana.
const C = {
  groom: "Rahul",  groomFull: "Rahul Pachore",  groomParents: "Son of Rajesh & Ruchi Pachore",
  bride: "Pallavi", brideFull: "Pallavi Bhalse", brideParents: "Daughter of Swaminath & Kanti Bhalse",
  weddingDate: "2027-02-27",   // saal-mahina-din
  city: "Indore",
  venue: "Maa Savitri Garden",
  address: "MR 10, Heera Nagar, Indore, MP",
  countdownTo: "2027-02-27T19:00:00+05:30",   // reception
  phone: "919243622108",   // 91 ke saath
  functions: [             // [naam, date, time] : images assets/e0 se e8 isi order mein
    ["Ganesh Pujan", "26 February 2027", "11:00 AM"],
    ["Mata Pujan",   "26 February 2027", "2:00 PM"],
    ["Mehendi",      "26 February 2027", "5:00 PM"],
    ["Haldi",        "27 February 2027", "11:00 AM"],
    ["Mandap",       "27 February 2027", "1:00 PM"],
    ["Mamera",       "27 February 2027", "3:00 PM"],
    ["Baraat",       "27 February 2027", "5:00 PM"],
    ["Reception",    "27 February 2027", "7:00 PM"],
    ["Phere",        "27 February 2027", "11:00 PM"]
  ],
  photos: ["photos/1.webp","photos/2.webp","photos/3.webp","photos/4.webp","photos/5.webp","photos/6.webp","photos/7.webp","photos/8.webp"]
};
// WeddingStories editor integration: safely merge non-empty customer data saved by customize.html/create.html/studio.html.
try {
  const WS_PARAMS = new URLSearchParams(location.search);
  const WS_DATA = WS_PARAMS.get("pub") === "1" ? (window.parent && window.parent.__WS_PUBLIC_DATA__ ? window.parent.__WS_PUBLIC_DATA__ : null) : (WS_PARAMS.get("custom") === "1" ? JSON.parse(localStorage.getItem("ws_wedding_data") || "{}") : null);
  if (WS_DATA && typeof WS_DATA === "object") {
    Object.keys(WS_DATA).forEach((k) => {
      const v = WS_DATA[k];
      if (v === "" || v === null || v === undefined) return;
      if (Array.isArray(v) && v.length === 0) return;
      C[k] = v;
    });
    if (C.phone) C.phone = String(C.phone).replace(/\D+/g, "");
    if ((!WS_DATA.countdownTo || isNaN(new Date(WS_DATA.countdownTo))) && WS_DATA.weddingDate) {
      C.countdownTo = WS_DATA.weddingDate + "T19:00:00+05:30";
    }
  }
} catch (_) {}
