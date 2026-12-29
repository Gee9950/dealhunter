export type Deal = {
  id: string; title: string; category: string; condition: 'Neu' | 'Gebraucht'; price: number;
  marketValue: number; shipping: number; fees: number; source: string; url: string;
  note: string; isDemo: true;
};

// Transparente Beispieldaten zum Testen der Oberfläche – ausdrücklich keine Live-Angebote.
export const demoDeals: Deal[] = [
  { id:'d1', title:'Apple Watch SE (2. Gen.)', category:'Elektronik', condition:'Gebraucht', price:55, marketValue:89, shipping:5, fees:8, source:'Demo-Angebot', url:'https://www.ebay.de/', note:'Zustand und Akkukapazität unbedingt prüfen.', isDemo:true },
  { id:'d2', title:'Bosch Professional Akkuschrauber', category:'Werkzeug', condition:'Gebraucht', price:65, marketValue:105, shipping:6, fees:9, source:'Demo-Angebot', url:'https://www.kleinanzeigen.de/', note:'Akku, Ladegerät und Seriennummer prüfen.', isDemo:true },
  { id:'d3', title:'Sony WH-1000XM5', category:'Elektronik', condition:'Neu', price:189, marketValue:249, shipping:0, fees:18, source:'Demo-Angebot', url:'https://www.idealo.de/', note:'Neuware: Händler, Garantie und Rückgabe prüfen.', isDemo:true },
  { id:'d4', title:'LEGO Technic Set', category:'Spielzeug', condition:'Neu', price:72, marketValue:99, shipping:4, fees:8, source:'Demo-Angebot', url:'https://www.idealo.de/', note:'Setnummer und Vollständigkeit kontrollieren.', isDemo:true },
  { id:'d5', title:'Nintendo Switch OLED', category:'Gaming', condition:'Gebraucht', price:145, marketValue:195, shipping:6, fees:14, source:'Demo-Angebot', url:'https://www.ebay.de/', note:'Display, Joy-Cons und Konsolen-Sperre prüfen.', isDemo:true },
  { id:'d6', title:'Makita Baustellenradio', category:'Werkzeug', condition:'Gebraucht', price:48, marketValue:75, shipping:5, fees:7, source:'Demo-Angebot', url:'https://www.kleinanzeigen.de/', note:'Modellnummer und Funktion verifizieren.', isDemo:true }
];

export function economics(deal: Deal) {
  const net = deal.marketValue - deal.price - deal.shipping - deal.fees;
  const roi = deal.price > 0 ? (net / deal.price) * 100 : 0;
  const discount = deal.marketValue > 0 ? ((deal.marketValue - deal.price) / deal.marketValue) * 100 : 0;
  const score = Math.max(0, Math.min(100, Math.round(discount * 0.55 + Math.max(0, roi) * 0.45)));
  return { net, roi, discount, score };
}
