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
  english: '“Shmuel said: … The interval between one tekufah and the next is 91 days, seven hours, and one-half hour.”',
  note: 'Four of those make 365¼ days.',
}

export const SOURCES = {
  birkat: [
    {
      ref: 'Berakhot 59b',
      url: `${SEFARIA}Berakhot.59b`,
      hebrew: 'הָרוֹאֶה חַמָּה בִּתְקוּפָתָהּ … אוֹמֵר: בָּרוּךְ ... עוֹשֵׂה בְרֵאשִׁית. וְאֵימַת הָוֵי? אָמַר אַבָּיֵי: כׇּל עֶשְׂרִין וּתְמָנְיָא שְׁנִין, וְהָדַר מַחְזוֹר וְנָפְלָה תְּקוּפַת נִיסָן בְּשַׁבְּתַאי, בְּאוּרְתָּא דִּתְלָת נַגְהֵי אַרְבַּע',
      english: '“One who sees the sun at its turning point … says: Blessed ... is the Maker of creation. And when is that? Abaye said: every 28 years, when the cycle comes round again and the Nisan tekufah falls in Saturn, on the evening after the third day, going into the fourth.”',
    },
    eruvin,
    {
  ref: 'Maimonides, Kiddush HaChodesh 9:3',
  url: `${SEFARIA}Mishneh_Torah%2C_Sanctification_of_the_New_Month.9.3`,
  english: 'In summary: counting 365¼ days to a year, the first spring tekufah came 7 days, 9 hours and 642 parts before the new moon of Nisan.',
  note: 'That works out to the very start of a Wednesday.',
    },
  ],
  talUmatar: [
    {
      ref: 'Ta’anit 10a',
      url: `${SEFARIA}Taanit.10a`,
      hebrew: 'תַּנְיָא, חֲנַנְיָה אוֹמֵר: וּבַגּוֹלָה, עַד שִׁשִּׁים בַּתְּקוּפָה. אָמַר רַב הוּנָא בַּר חִיָּיא אָמַר שְׁמוּאֵל: הֲלָכָה כַּחֲנַנְיָה. … אָמַר רַב פָּפָּא, הִלְכְתָא: יוֹם שִׁשִּׁים כִּלְאַחַר שִׁשִּׁים',
      english: '“It was taught: Ḥananya says: In the diaspora, [they do not ask for rain] until sixty days into the tekufah. Rav Huna bar Ḥiyya said in the name of Shmuel: The halakhah follows Ḥananya. ... Rav Pappa said: The halakhah is that the sixtieth day is treated as a day after sixty.”',
      note: 'So the request begins on the sixtieth day itself.',
    },
    eruvin,
  ],
  passover: [
    {
      ref: 'Deuteronomy 16:1',
      url: `${SEFARIA}Deuteronomy.16.1`,
      hebrew: 'שָׁמוֹר אֶת חֹדֶשׁ הָאָבִיב',
      english: '“Observe the month of Abib [spring].”',
    },
    {
      ref: 'Rosh Hashanah 21a',
      url: `${SEFARIA}Rosh_Hashanah.21a`,
      hebrew: 'שְׁלַח לֵיהּ רַב הוּנָא בַּר אָבִין לְרָבָא: כַּד חָזֵית דְּמָשְׁכָה תְּקוּפַת טֵבֵת עַד שִׁיתְּסַר בְּנִיסָן, עַבְּרַהּ לְהַהִיא שַׁתָּא',
      english: '“Rav Huna bar Avin sent to Rava: When you see the winter tekufah [season] stretching to the sixteenth of Nisan, make that year a leap year.”',
    },
    {
      ref: 'Maimonides, Kiddush HaChodesh 10:1',
      url: `${SEFARIA}Mishneh_Torah%2C_Sanctification_of_the_New_Month.10.1`,
      english: 'In summary: some hold that the solar year is 365 days, 5 hours, 997 parts and 48 moments. By that count, 19 solar years match the calendar’s 19-year cycle with nothing left over.',
      note: 'This is the year known as Rav Adda’s.',
    },
    {
      ref: 'Maimonides, Kiddush HaChodesh 10:6',
      url: `${SEFARIA}Mishneh_Torah%2C_Sanctification_of_the_New_Month.10.6`,
      english: 'In summary: Maimonides believes the Sages relied on the shorter year, the one known as Rav Adda’s, when deciding on leap years, because it is the more accurate of the two.',
    },
  ],
} satisfies Record<string, Source[]>