export interface Source {
  ref: string
  url: string
  hebrew?: string
  english: string
  note?: string
}

// "english" translates exactly what "hebrew" quotes, or summarizes where there is no
// Hebrew. Anything we add in explanation goes in "note".
const SEFARIA = 'https://www.sefaria.org/'

const eruvin: Source = {
  ref: 'Eruvin 56a',
  url: `${SEFARIA}Eruvin.56a`,
  hebrew: 'אָמַר שְׁמוּאֵל: … וְאֵין בֵּין תְּקוּפָה לִתְקוּפָה אֶלָּא תִּשְׁעִים וְאֶחָד יוֹם וְשֶׁבַע שָׁעוֹת וּמֶחֱצָה',
  english: '“Shmuel said: … And between one tekufah and the next there are exactly 91 days and seven and a half hours.”',
  note: 'Four of those make 365¼ days.',
}

export const SOURCES = {
  birkat: [
    {
      ref: 'Berakhot 59b',
      url: `${SEFARIA}Berakhot.59b`,
      hebrew: 'הרואה חמה בתקופתה … אומר ברוך עושה בראשית. ואימת הוי? אמר אביי: כל כ״ח שנין, והדר מחזור ונפלה תקופת ניסן בשבתאי, באורתא דתלת נגהי ארבע',
      english: '“One who sees the sun at its turning point … says: Blessed is the Maker of creation. And when is that? Abaye said: every 28 years, when the cycle comes round again and the Nisan tekufah falls in Saturn, on the evening after the third day, going into the fourth.”',
    },
    eruvin,
  ],
  talUmatar: [
    {
      ref: 'Ta’anit 10a',
      url: `${SEFARIA}Taanit.10a`,
      hebrew: 'תַּנְיָא, חֲנַנְיָה אוֹמֵר: וּבַגּוֹלָה, עַד שִׁשִּׁים בַּתְּקוּפָה. אָמַר רַב הוּנָא בַּר חִיָּיא אָמַר שְׁמוּאֵל: הֲלָכָה כַּחֲנַנְיָה. … אָמַר רַב פָּפָּא, הִלְכְתָא: יוֹם שִׁשִּׁים כִּלְאַחַר שִׁשִּׁים',
      english: '“It was taught: Ḥananya says: And in the diaspora, not until sixty days into the season. Rav Huna bar Ḥiyya said in Shmuel’s name: The law follows Ḥananya. … Rav Pappa said: The law is that the sixtieth day is like after sixty.”',
      note: 'So the request begins on the sixtieth day itself.',
    },
    eruvin,
  ],
  passover: [
    {
      ref: 'Deuteronomy 16:1',
      url: `${SEFARIA}Deuteronomy.16.1`,
      hebrew: 'שָׁמוֹר אֶת חֹדֶשׁ הָאָבִיב',
      english: '“Keep the month of spring.”',
    },
    {
      ref: 'Rosh Hashanah 21a',
      url: `${SEFARIA}Rosh_Hashanah.21a`,
      hebrew: 'שלח ליה רב הונא בר אבין לרבא: כד חזית דמשכה תקופת טבת עד שיתסר בניסן, עברה לההיא שתא',
      english: '“Rav Huna bar Avin sent to Rava: When you see the winter season stretching to the sixteenth of Nisan, make that year a leap year.”',
    },
    {
      ref: 'Maimonides, Kiddush HaChodesh 10:6',
      url: `${SEFARIA}Mishneh_Torah%2C_Sanctification_of_the_New_Month.10.6`,
      english: 'In summary: the Sages relied on the shorter year, the one known as Rav Adda’s, when deciding on leap years, because it is the more accurate of the two.',
    },
  ],
} satisfies Record<string, Source[]>