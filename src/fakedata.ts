// fakedata.ts
export interface Questions {
  id: number;
  text: string;
  image: string;
  trend: boolean;
  date: string; // ISO datetime
}
export interface OptionPool {
  questionId: number;
  text: string;
  options: Option[];
}

export interface Option {
  id: number;
  text: string;
}
// Base tarih
const baseDate = new Date(2025, 10, 8, 8, 0, 0); // 2025-11-08 08:00:00

export const questions: Questions[] = [
  { id: 1, text: "Sen olsan kiminle yemeğe çıkardın?", image: "https://placehold.co/40x40", trend: true, date: new Date(baseDate.getTime() + 0 * 60000).toISOString() },
  { id: 2, text: "Yaşayacak olsan hangi şehirde olurdun?", image: "https://placehold.co/40x40", trend: false, date: new Date(baseDate.getTime() + 0 * 60000).toISOString() },
  { id: 3, text: "Sana bir süper güç verilse, hangisini seçerdin?", image: "https://placehold.co/40x40", trend: true, date: new Date(baseDate.getTime() + 0 * 60000).toISOString() },
  { id: 4, text: "Bir film evreninde yaşama şansın olsa, hangisini seçerdin?", image: "https://placehold.co/40x40", trend: false, date: new Date(baseDate.getTime() + 0 * 60000).toISOString() },
  { id: 5, text: "Tarihte biriyle tanışma fırsatın olsa, kim olurdu?", image: "https://placehold.co/40x40", trend: true, date: new Date(baseDate.getTime() + 0 * 60000).toISOString() },
  { id: 6, text: "Hayalin olan meslek ne olurdu?", image: "https://placehold.co/40x40?text=6", trend: false, date: new Date(baseDate.getTime() + 0 * 60000).toISOString() },
  { id: 7, text: "Bir dizide başrol olsan, hangisinde olmak isterdin?", image: "https://placehold.co/40x40?text=7", trend: false, date: new Date(baseDate.getTime() + 0 * 60000).toISOString() },
  { id: 8, text: "Hangi teknolojik icadı keşfetmek isterdin?", image: "https://placehold.co/40x40?text=8", trend: true, date: new Date(baseDate.getTime() + 0 * 60000).toISOString() },
  { id: 9, text: "Favori tatil rotan neresi olurdu?", image: "https://placehold.co/40x40?text=9", trend: false, date: new Date(baseDate.getTime() + 0 * 60000).toISOString() },
  { id: 10, text: "Hangi ünlü ile yemek yemek isterdin?", image: "https://placehold.co/40x40?text=SE0", trend: false, date: new Date(baseDate.getTime() + 0 * 60000).toISOString() },
  { id: 11, text: "Süper gücün ne olmalı?", image: "https://placehold.co/40x40?text=SESE", trend: true, date: new Date(baseDate.getTime() + 0 * 60000).toISOString() },
  { id: 12, text: "Hangi dizide başrol olmayı isterdin?", image: "https://placehold.co/40x40?text=SE2", trend: false, date: new Date(baseDate.getTime() + 0 * 60000).toISOString() },
  { id: 13, text: "En sevdiğin film türü nedir?", image: "https://placehold.co/40x40?text=SE3", trend: false, date: new Date(baseDate.getTime() + 0 * 60000).toISOString() },
  { id: 14, text: "Hayatında unutamadığın an?", image: "https://placehold.co/40x40?text=SE4", trend: true, date: new Date(baseDate.getTime() + 0 * 60000).toISOString() },
  { id: 15, text: "En sevdiğin yemek nedir?", image: "https://placehold.co/40x40?text=SE5", trend: false, date: new Date(baseDate.getTime() + 0 * 60000).toISOString() },
  { id: 16, text: "Hangi dili öğrenmek isterdin?", image: "https://placehold.co/40x40?text=SE6", trend: false, date: new Date(baseDate.getTime() + 0 * 60000).toISOString() },
  { id: 17, text: "Müzik zevkini en iyi tanımlayan şarkı?", image: "https://placehold.co/40x40?text=SE7", trend: true, date: new Date(baseDate.getTime() + 0 * 60000).toISOString() },
  { id: 18, text: "En sevdiğin tatil aktivitesi?", image: "https://placehold.co/40x40?text=SE8", trend: false, date: new Date(baseDate.getTime() + 0 * 60000).toISOString() },
  { id: 19, text: "Hangi sporu yapmak istersin?", image: "https://placehold.co/40x40?text=SE9", trend: false, date: new Date(baseDate.getTime() + 0 * 60000).toISOString() },
  { id: 20, text: "Hayalindeki ev nasıl?", image: "https://placehold.co/40x40?text=20", trend: true, date: new Date(baseDate.getTime() + 0 * 60000).toISOString() },
  { id: 21, text: "Favori mevsimin hangisi?", image: "https://placehold.co/40x40?text=2SE", trend: false, date: new Date(baseDate.getTime() + 0 * 60000).toISOString() },
  { id: 22, text: "En sevdiğin dizi nedir?", image: "https://placehold.co/40x40?text=22", trend: false, date: new Date(baseDate.getTime() + 0 * 60000).toISOString() },
  { id: 23, text: "Hangi hayvanı evcil olarak isterdin?", image: "https://placehold.co/40x40?text=23", trend: true, date: new Date(baseDate.getTime() + 0 * 60000).toISOString() },
  { id: 24, text: "En unutamadığın tatil?", image: "https://placehold.co/40x40?text=24", trend: false, date: new Date(baseDate.getTime() + 0 * 60000).toISOString() },
  { id: 25, text: "Favori tatlı nedir?", image: "https://placehold.co/40x40?text=25", trend: false, date: new Date(baseDate.getTime() + 0 * 60000).toISOString() },
  { id: 26, text: "Hangi süper kahraman olmak isterdin?", image: "https://placehold.co/40x40?text=26", trend: true, date: new Date(baseDate.getTime() + 0 * 60000).toISOString() },
  { id: 27, text: "En sevdiğin oyun nedir?", image: "https://placehold.co/40x40?text=27", trend: false, date: new Date(baseDate.getTime() + 0 * 60000).toISOString() },
  { id: 28, text: "Gelecekte hangi ülkeyi ziyaret etmek isterdin?", image: "https://placehold.co/40x40?text=28", trend: false, date: new Date(baseDate.getTime() + 0 * 60000).toISOString() },
  { id: 29, text: "Favori meyven hangisi?", image: "https://placehold.co/40x40?text=29", trend: true, date: new Date(baseDate.getTime() + 0 * 60000).toISOString() },
  { id: 30, text: "En sevdiğin renk?", image: "https://placehold.co/40x40?text=30", trend: false, date: new Date(baseDate.getTime() + 0 * 60000).toISOString() },
  { id: 31, text: "Hayalindeki iş nedir?", image: "https://placehold.co/40x40?text=3SE", trend: false, date: new Date(baseDate.getTime() + 0 * 60000).toISOString() },
  { id: 32, text: "Favori kahve türün?", image: "https://placehold.co/40x40?text=32", trend: true, date: new Date(baseDate.getTime() + 0 * 60000).toISOString() },
  { id: 33, text: "En sevdiğin tatil aktivitesi?", image: "https://placehold.co/40x40?text=33", trend: false, date: new Date(baseDate.getTime() + 0 * 60000).toISOString() },
  { id: 34, text: "Hangi teknolojiyi denemek isterdin?", image: "https://placehold.co/40x40?text=34", trend: false, date: new Date(baseDate.getTime() + 0 * 60000).toISOString() },
  { id: 35, text: "Favori oyun konsolun?", image: "https://placehold.co/40x40?text=35", trend: true, date: new Date(baseDate.getTime() + 0 * 60000).toISOString() },
  { id: 36, text: "En sevdiğin film kahramanı?", image: "https://placehold.co/40x40?text=36", trend: false, date: new Date(baseDate.getTime() + 0 * 60000).toISOString() },
  { id: 37, text: "Hangi tatil aktivitesini tercih edersin?", image: "https://placehold.co/40x40?text=37", trend: false, date: new Date(baseDate.getTime() + 0 * 60000).toISOString() },
  { id: 38, text: "En sevdiğin kitap?", image: "https://placehold.co/40x40?text=38", trend: true, date: new Date(baseDate.getTime() + 0 * 60000).toISOString() },
  { id: 39, text: "Favori içeceğin?", image: "https://placehold.co/40x40?text=39", trend: false, date: new Date(baseDate.getTime() + 0 * 60000).toISOString() },
  { id: 40, text: "Hangi hayvanı görmek isterdin?", image: "https://placehold.co/40x40?text=40", trend: false, date: new Date(baseDate.getTime() + 0 * 60000).toISOString() },
  { id: 41, text: "En sevdiğin tatlı?", image: "https://placehold.co/40x40?text=4SE", trend: true, date: new Date(baseDate.getTime() + 0 * 60000).toISOString() },
  { id: 42, text: "Favori dondurma çeşidin?", image: "https://placehold.co/40x40?text=42", trend: false, date: new Date(baseDate.getTime() + 0 * 60000).toISOString() },
  { id: 43, text: "En sevdiğin çikolata?", image: "https://placehold.co/40x40?text=43", trend: false, date: new Date(baseDate.getTime() + 0 * 60000).toISOString() },
  { id: 44, text: "Hangi film türünü seviyorsun?", image: "https://placehold.co/40x40?text=44", trend: true, date: new Date(baseDate.getTime() + 0 * 60000).toISOString() },
  { id: 45, text: "Favori müzik türün?", image: "https://placehold.co/40x40?text=45", trend: false, date: new Date(baseDate.getTime() + 0 * 60000).toISOString() },
  { id: 46, text: "En sevdiğin şarkıcı?", image: "https://placehold.co/40x40?text=46", trend: false, date: new Date(baseDate.getTime() + 0 * 60000).toISOString() },
  { id: 47, text: "Hangi yemekleri denemek isterdin?", image: "https://placehold.co/40x40?text=47", trend: true, date: new Date(baseDate.getTime() + 0 * 60000).toISOString() },
  { id: 48, text: "En sevdiğin restoran?", image: "https://placehold.co/40x40?text=48", trend: false, date: new Date(baseDate.getTime() + 0 * 60000).toISOString() },
  { id: 49, text: "Hangi şehri gezmek isterdin?", image: "https://placehold.co/40x40?text=49", trend: false, date: new Date(baseDate.getTime() + 0 * 60000).toISOString() },
  { id: 50, text: "Favori tatil yemeğin?", image: "https://placehold.co/40x40?text=50", trend: true, date: new Date(baseDate.getTime() + 0 * 60000).toISOString() },
  { id: 49, text: "Hangi şehri gezmek isterdin?", image: "https://placehold.co/40x40?text=49", trend: false, date: new Date(baseDate.getTime() + 0 * 60000).toISOString() },
  { id: 50, text: "Favori tatil yemeğin?", image: "https://placehold.co/40x40?text=50", trend: true, date: new Date(baseDate.getTime() + 0 * 60000).toISOString() },
  { id: 49, text: "Hangi şehri gezmek isterdin?", image: "https://placehold.co/40x40?text=49", trend: false, date: new Date(baseDate.getTime() + 0 * 60000).toISOString() },
  { id: 50, text: "Favori tatil yemeğin?", image: "https://placehold.co/40x40?text=50", trend: true, date: new Date(baseDate.getTime() + 0 * 60000).toISOString() },
  { id: 49, text: "Hangi şehri gezmek isterdin?", image: "https://placehold.co/40x40?text=49", trend: false, date: new Date(baseDate.getTime() + 0 * 60000).toISOString() },
  { id: 50, text: "Favori tatil yemeğin?", image: "https://placehold.co/40x40?text=50", trend: true, date: new Date(baseDate.getTime() + 0 * 60000).toISOString() },
  { id: 50, text: "Favori tatil yemeğin?", image: "https://placehold.co/40x40?text=50", trend: true, date: new Date(baseDate.getTime() + 0 * 60000).toISOString() },
  { id: 50, text: "Favori tatil yemeğin?", image: "https://placehold.co/40x40?text=50", trend: true, date: new Date(baseDate.getTime() + 0 * 60000).toISOString() },
  { id: 50, text: "Favori tatil yemeğin?", image: "https://placehold.co/40x40?text=50", trend: true, date: new Date(baseDate.getTime() + 0 * 60000).toISOString() },
  { id: 50, text: "Favori tatil yemeğin?", image: "https://placehold.co/40x40?text=50", trend: true, date: new Date(baseDate.getTime() + 0 * 60000).toISOString() },
  { id: 50, text: "Favori tatil yemeğin?", image: "https://placehold.co/40x40?text=50", trend: true, date: new Date(baseDate.getTime() + 0 * 60000).toISOString() },
  { id: 50, text: "Favori tatil yemeğin?", image: "https://placehold.co/40x40?text=50", trend: true, date: new Date(baseDate.getTime() + 0 * 60000).toISOString() },
  { id: 50, text: "Favori tatil yemeğin?", image: "https://placehold.co/40x40?text=50", trend: true, date: new Date(baseDate.getTime() + 0 * 60000).toISOString() },
  { id: 50, text: "Favori tatil yemeğin?", image: "https://placehold.co/40x40?text=50", trend: true, date: new Date(baseDate.getTime() + 0 * 60000).toISOString() },
  { id: 50, text: "Favori tatil yemeğin?", image: "https://placehold.co/40x40?text=50", trend: true, date: new Date(baseDate.getTime() + 0 * 60000).toISOString() },
];


export const optionPool: OptionPool[] = [
  {
    questionId: 3,
    text: "Sana bir süper güç verilse, hangisini seçerdin?",
    options: [
      { id: 1, text: "Uçmak" },
      { id: 2, text: "Nefessiz yüzmek" },
      { id: 3, text: "Görünmez olmak" },
      { id: 4, text: "Zamanda yolculuk yapmak" },
      { id: 5, text: "Süper hız" },
      { id: 6, text: "Telepati" },
      { id: 7, text: "Zihin kontrolü" },
      { id: 8, text: "Hayvanlarla konuşmak" },
      { id: 9, text: "Işınlanmak" },
      { id: 10, text: "Görünmez duvar yaratmak" }
    ],
  }
];
export function getOptionsByQuestionId(questionId: number): Option[] {
  const poolItem = optionPool.find(item => item.questionId === questionId);
  return poolItem?.options || [];
}


export const getTrendingQuestions = (take: number = 10) => {
  return questions.filter((q) => q.trend).slice(0, take);
};

export const getDesc = () => {
  return sortByDateDesc(questions);
}

export const sortByDateDesc = (items: Questions[]): Questions[] => {
  return [...items].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
};