# Colour, lacquer, metal, shell and wood for drawing decorated koto by code

Researched 20 December 2026. Notes for a designer; the game's limits are in [00_what_the_game_can_show.md](00_what_the_game_can_show.md).

**How far each source was read.** Pages were opened through a page-reading tool that answers questions about a page, not read line by line, so check wording before quoting. **[search extract]** = only a search result was seen. **[ours]** = our proposal or estimate, not a source's value. **[calc]** = computed here. The shared web-search limit ran out early, so later sources are pages opened directly (mostly Kotobank, which republishes Japanese dictionaries and encyclopedias). Museum object pages on lacquer were hardly reached: see the gaps.

**One trap first.** In old colour names 青 (*ao*) is mostly **green**. The word once covered blue, green and indigo ([Kotobank, 青色](https://kotobank.jp/word/%E9%9D%92%E8%89%B2)), and the Kyoto Costume Museum glosses the kasane lining 青 as green ([楝 page 463](https://costume.iz2.or.jp/color/463.html), [卯の花 page 462](https://costume.iz2.or.jp/color/462.html)). Do not draw it blue.

## 1. Which traditional colours are useful, and what are their sRGB values?

### Takeaway
There is no official sRGB value for a traditional colour. Three web lists agree well on some names (yamabuki, ukon, karashi, akane, ruri) and disagree badly on others (gunjō, kuchiba, matsuba, murasaki). Use the table as a range to choose from.

### Cited Findings

Sources of the columns: [colordic.org](https://www.colordic.org/w) (465 names); NIPPON COLORS, read from [a published extract of its 250 values](https://raw.githubusercontent.com/wsuzume/jpcolor/master/jpcolor.csv); JIS names with a Munsell-based value from [Japanese Wikipedia, JIS慣用色名](https://ja.wikipedia.org/wiki/JIS%E6%85%A3%E7%94%A8%E8%89%B2%E5%90%8D). A dash means that list has no such name. The last column is the largest colour difference between any two listed values **[calc]**; we call 15 or more strong.

| Name | Reading | colordic | NIPPON COLORS | JIS, via Wikipedia | Largest difference (ΔE2000) |
|---|---|---|---|---|---|
| **Reds** | | | | | |
| 朱色 | shu-iro | `#EB6101` | – | `#ED514E` | 17 **strong** |
| 紅 | kurenai / beni | `#D7003A` | `#CB1B45` | `#BD1E48` | 7 |
| 臙脂 | enji | `#B94047` | `#9F353A` | `#AE3846` | 6 |
| 蘇芳 | suō | `#9E3D3F` | `#8E354A` | `#974B52` | 8 |
| 茜色 | akane-iro | `#B7282E` | – | `#A0283A` | 7 |
| 弁柄色 | bengara-iro | `#8F2E14` | `#9A5034` | `#8A4031` | 9 |
| 深緋 | koki-hi / koki-ake | `#C9171E` | `#86473F` | – | 15 **strong** |
| **Pinks** | | | | | |
| 桜色 | sakura-iro | `#FEF4F4` | `#FEDFE1` | `#FFDBED` | 12 |
| 鴇色 | toki-iro | `#F4B3C2` | `#EEA9A9` | `#F9A1D0` | 14 |
| 一斤染 | ikkon-zome | `#F5B199` | `#F4A7B9` | – | 15 **strong** |
| 薄紅 | usubeni | `#F0908D` | `#E87A90` | – | 9 |
| 紅梅色 | kōbai-iro | `#F2A0A1` | `#E16B8C` | `#E08899` | 14 |
| **Yellows and oranges** | | | | | |
| 山吹色 | yamabuki-iro | `#F8B500` | `#FFB11B` | `#FFA500` | 7 |
| 鬱金色 | ukon-iro | `#FABF14` | `#EFBB24` | `#FCAC00` | 7 |
| 芥子色 | karashi-iro | `#D0AF4C` | `#CAAD5F` | `#CDA966` | 6 |
| 支子色・梔子 | kuchinashi-iro | `#FBCA4D` | `#F6C555` | – | 2 |
| 黄檗色 | kihada-iro | `#FEF263` | `#FBE251` | `#D9CB65` | 10 |
| 女郎花 | ominaeshi | `#F2F2B0` | `#DDD23B` | – | 14 |
| 朽葉色 | kuchiba-iro | `#917347` | `#E2943B` | `#897868` | 24 **strong** |
| 黄丹 | ōni / ōtan | `#EE7948` | `#F05E1C` | `#EF6D3E` | 6 |
| 黄櫨染 | kōrozen | `#D66A35` | `#7D532C` | – | 22 **strong** |
| **Greens** | | | | | |
| 萌黄 | moegi (bright) | `#AACF53` | `#7BA23F` | `#96AA3D` | 13 |
| 萌葱色 | moegi (dark) | `#006E54` | – | `#15543B` | 9 |
| 松葉色 | matsuba-iro | `#839B5C` | `#42602D` | `#6E815C` | 24 **strong** |
| 鶸色 | hiwa-iro | `#D7CF3A` | `#BEC23F` | `#C2C05C` | 7 |
| 鶯色 | uguisu-iro | `#928C36` | `#6C6A2D` | `#71714A` | 14 |
| 白緑 | byakuroku | `#D6E9CA` | `#A8D8B9` | `#CADBCF` | 10 |
| 緑青色 | rokushō-iro | `#47885E` | `#24936E` | `#5F836D` | 10 |
| 青磁色 | seiji-iro | `#7EBEA5` | `#69B0AC` | `#80AA9F` | 9 |
| 千歳緑 | chitose-midori | `#316745` | `#36563C` | `#4A6956` | 7 |
| **Blues** | | | | | |
| 藍色 | ai-iro | `#165E83` | `#0D5661` | `#2E4B71` | 16 **strong** |
| 紺色 | kon-iro | `#223A70` | `#0F2540` | `#333C5E` | 9 |
| 縹色 | hanada-iro | `#2792C3` | `#006284` | `#3C639B` | 19 **strong** |
| 浅葱色 | asagi-iro | `#00A3AF` | `#33A6B8` | `#0087AA` | 13 |
| 瓶覗 | kamenozoki | `#A2D7DD` | `#A5DEE4` | `#8CB4CE` | 14 |
| 群青色 | gunjō-iro | `#4C6CB3` | `#51A8DD` | `#414FA3` | 34 **strong** |
| 瑠璃色 | ruri-iro | `#1E50A2` | `#005CAF` | `#3451A4` | 7 |
| 紺青 | konjō | `#192F60` | `#113285` | `#3D496B` | 11 |
| 褐色・勝色 | kachi-iro | `#4D4C61` | `#08192D` | `#383C57` | 18 **strong** |
| **Purples** | | | | | |
| 紫 | murasaki | `#884898` | `#592C63` | `#A260BF` | 23 **strong** |
| 江戸紫 | edo-murasaki | `#745399` | `#77428D` | `#5F4C86` | 7 |
| 京紫 | kyō-murasaki | `#9D5B8B` | – | – | – |
| 深紫 | koki-murasaki | `#493759` | `#4A225D` | – | 8 |
| 藤色 | fuji-iro | `#BBBCDE` | `#8B81C3` | `#A09BD8` | 18 **strong** |
| 桔梗色 | kikyō-iro | `#5654A2` | `#6A4C9C` | `#4A49AD` | 8 |
| 二藍 | futa-ai | `#915C8B` | `#70649A` | – | 11 |
| 蒲葡 | ebi-zome | `#7A4171` | `#6D2E5B` | – | 6 |
| **Browns and greys** | | | | | |
| 焦茶 | kogecha | `#6F4B3E` | `#563F2E` | `#594639` | 8 |
| 江戸茶 | edo-cha | `#CD8C5C` | `#AF5F3C` | – | 15 **strong** |
| 利休茶 | rikyū-cha | `#A59564` | `#897D55` | – | 9 |
| 利休鼠 | rikyū-nezu | `#888E7E` | `#707C74` | `#787C7A` | 9 |
| 銀鼠 | gin-nezu | `#AFAFB0` | `#91989F` | `#A0A0A0` | 8 |
| 鈍色 | nibi-iro | `#727171` | `#656765` | – | 5 |
| **Whites and blacks** | | | | | |
| 胡粉色 | gofun-iro | `#FFFFFC` | `#FFFFFB` | `#F2E8EC` | 8 |
| 白練 | shiro-neri | `#F3F3F2` | `#FCFAF2` | – | 4 |
| 生成り色 | kinari-iro | `#FBFAF5` | – | `#F0E2E0` | 8 |
| 象牙色 | zōge-iro | `#F8F4E6` | – | `#E3D4CA` | 9 |
| 墨 | sumi | `#595857` | `#1C1C1C` | `#313131` | 20 **strong** |
| 漆黒 | shikkoku | `#0D0015` | – | – | – |
| 蝋色・呂色 | rō-iro | `#2B2B2B` | `#0C0C0C` | – | 9 |

**Where the web values come from**
- JIS Z 8102 defines its names by Munsell notation. Wikipedia's hex values are written "with the Munsell values in mind" and the page says to use them only as a guide — [JIS慣用色名](https://ja.wikipedia.org/wiki/JIS%E6%85%A3%E7%94%A8%E8%89%B2%E5%90%8D). The standard has 269 names — Yamaguchi University paper [search extract](https://petit.lib.yamaguchi-u.ac.jp/21289/files/154604).
- NIPPON COLORS credits a printed book, *日本の伝統色* (PIE BOOKS, 2007) — [nipponcolors.com](https://nipponcolors.com/). It gives CMYK beside RGB, so its values probably follow printed samples (our inference).
- colordic.org states no source or accuracy on its front page — [colordic.org](https://www.colordic.org/).
- Japanese Wikipedia's long colour list calls its own values approximate, "one example" — [日本の色の一覧](https://ja.wikipedia.org/wiki/%E6%97%A5%E6%9C%AC%E3%81%AE%E8%89%B2%E3%81%AE%E4%B8%80%E8%A6%A7).
- One table built on Nagasaki Seiki's book gives several different hex values for tokiiro 鴇色 alone (`#FF99E6`, `#F5C9C6`, `#F9A1D0`, `#FA9CB8`) — Qiita [blog, search extract](https://qiita.com/kaizen_nagoya/items/0cbaa9852d839f66c572).

**Why a historical dye has no single value**
- Futa-ai 二藍 is safflower plus indigo, and the mix changed with the wearer's age: less indigo for the young (redder), less safflower in middle age (bluer) — [Kotobank, 二藍](https://kotobank.jp/word/%E4%BA%8C%E8%97%8D).
- Kōrozen 黄櫨染 is yellowish brown in one dictionary and reddish yellow in another — [Kotobank, 黄櫨染](https://kotobank.jp/word/%E9%BB%84%E6%AB%A8%E6%9F%93). The lists differ in the same way.
- Nibi-iro 鈍色 was dyed darker or lighter by how close the dead person was — [Kotobank, 鈍色](https://kotobank.jp/word/%E9%88%8D%E8%89%B2).
- Two city purples: kyō-murasaki 京紫 is the redder, edo-murasaki 江戸紫 the bluer — [Kotobank, 京紫](https://kotobank.jp/word/%E4%BA%AC%E7%B4%AB), [Kotobank, 江戸紫](https://kotobank.jp/word/%E6%B1%9F%E6%88%B8%E7%B4%AB).
- Moegi is two colours: 萌黄 is usually the bright yellow-green, 萌葱 the dark green — [Kotobank, 萌葱](https://kotobank.jp/word/%E8%90%8C%E8%91%B1).
- Kachi-iro 褐色 is "indigo so dark that it looks black" in one dictionary, "dark purplish blue" in another — [Kotobank, 褐色](https://kotobank.jp/word/%E8%A4%90%E8%89%B2). The same characters read *kasshoku* mean plain brown.

**Associations**

| Colour or pair | Meaning | Source |
|---|---|---|
| Kōrozen 黄櫨染 | The emperor's robe; never allowed to subjects | [ja.wikipedia, 禁色](https://ja.wikipedia.org/wiki/%E7%A6%81%E8%89%B2), [Kotobank, 黄櫨染](https://kotobank.jp/word/%E9%BB%84%E6%AB%A8%E6%9F%93) |
| Ōni 黄丹 | The crown prince's robe. Gardenia plus safflower; linked with the sun | [ja.wikipedia, 禁色](https://ja.wikipedia.org/wiki/%E7%A6%81%E8%89%B2), [Kotobank, 黄丹](https://kotobank.jp/word/%E9%BB%84%E4%B8%B9) |
| Kuchinashi 支子色 | Banned in 881 because, dyed over with red, it passed for ōni | [ja.wikipedia, 禁色](https://ja.wikipedia.org/wiki/%E7%A6%81%E8%89%B2) |
| Deep purple 深紫, deep scarlet 深緋, deep suō 深蘇芳 | Kept to high court ranks | [ja.wikipedia, 禁色](https://ja.wikipedia.org/wiki/%E7%A6%81%E8%89%B2) |
| Aka-shirotsurubami 赤白橡, kikujin 麹塵 (also ao-shirotsurubami) | Restricted red and green robes; complete the "seven colours" | [ja.wikipedia, 禁色](https://ja.wikipedia.org/wiki/%E7%A6%81%E8%89%B2) |
| Nibi-iro 鈍色 | Heian mourning; black became the mourning colour in Meiji | [Kotobank, 鈍色](https://kotobank.jp/word/%E9%88%8D%E8%89%B2) |
| Kachi-iro 褐色 | Sounds like "victory"; liked for arms and for congratulation | [Kotobank, 褐色](https://kotobank.jp/word/%E8%A4%90%E8%89%B2) |
| Red-white, gold-silver, gold-red | Celebration (gift cords) | [Kotobank, 水引](https://kotobank.jp/word/%E6%B0%B4%E5%BC%95) |
| Black-white, indigo-white, yellow-white, all silver | Mourning (gift cords) | [Kotobank, 水引](https://kotobank.jp/word/%E6%B0%B4%E5%BC%95) |
| Black-white striped curtain 鯨幕 | Now mainly funerals. First dictionary example 1898, at a festival. Spread at funerals only from early Shōwa; once also used at happy events | [Kotobank, 鯨幕](https://kotobank.jp/word/%E9%AF%A8%E5%B9%95), [ja.wikipedia, 鯨幕](https://ja.wikipedia.org/wiki/%E9%AF%A8%E5%B9%95) (its sources are weak) |
| Five colours 五色 | Green/blue east, red south, yellow centre, white west, black north; used in Buddhism. The order varies | [Kotobank, 五色](https://kotobank.jp/word/%E4%BA%94%E8%89%B2) |
| Rikyū-nezu 利休鼠 | Greenish grey; the link with Sen no Rikyū is by association only. First example 1892 | [Kotobank, 利休鼠](https://kotobank.jp/word/%E5%88%A9%E4%BC%91%E9%BC%A0) |

### Inferences
- Choose within the range by material. Textile and paper: the JIS or NIPPON COLORS value. Lacquer is darker and browner than the cloth of the same name: use section 3.
- In the Wikipedia JIS column, vivid blues and oranges have a channel at `00` (asagi `#0087AA`, yamabuki `#FFA500`). Those colours lie outside sRGB and were clipped.
- The forbidden colours are history, not a present taboo for a game. Still, a skin called "Emperor" in kōrozen would look presumptuous. The colour without the title is harmless.
- **Avoid vertical black and white stripes** and a plain black-white-silver scheme: they say funeral. Black lacquer with gold has no such meaning.

### Gaps
- 四十八茶百鼠 ("48 browns, 100 greys", the Edo fashion for quiet colours): no source could be opened. The many -cha and -nezu names on [colordic.org](https://www.colordic.org/w) show the variety, but the story of the sumptuary laws is uncited here.
- irocore.com refuses automated reading. Books by Nagasaki Seiki and Yoshioka Sachio, DIC guides and the JIS text were not seen.

## 2. How were colours layered by season (襲の色目), and what are the gradations called?

### Takeaway
Twenty-six combinations are given below, many with the old text that names them. Sources often differ about the lining and the months, so a skin may say "after the kasane *fuji*" but never "the correct fuji".

### Cited Findings
- Two things share the name: the outer cloth and lining of one garment (重色目), and the whole stack of robes (襲色目) — [All About [search extract]](https://allabout.co.jp/gm/gc/190863/). The silk was thin, so the lining showed through — [Japanese wiki corpus [search extract]](https://www.japanesewiki.com/culture/Irome%20%28color%20combinations%29.html).
- Experts in court custom differ on some combinations — [ja.wikipedia, 色目](https://ja.wikipedia.org/wiki/%E8%89%B2%E7%9B%AE).
- The museum pages below quote the texts through the court-dress researcher Hachijō Tadamoto 八條忠基.

| Name | Outer / lining | When | Source | sRGB pair **[ours]** |
|---|---|---|---|---|
| Ume 梅 | white / suō | 11th month (Gosechi) to 2nd; another text: to 15th of the 1st | 物具装束抄, 女官餝抄, in [Costume Museum 532](https://costume.iz2.or.jp/color/532.html) | `#F2EEE4` / `#8E354A` |
| Kōbai 紅梅 | red / purple or suō; also white / suō | Spring | [Kotobank, 紅梅](https://kotobank.jp/word/%E7%B4%85%E6%A2%85) | `#C8324A` / `#8E354A` |
| Yuki-no-shita kōbai 雪の下紅梅 | white / red | Not stated; snow on red plum | [Kotobank, 雪の下紅梅](https://kotobank.jp/word/%E9%9B%AA%E3%81%AE%E4%B8%8B%E7%B4%85%E6%A2%85) | `#F2EEE4` / `#C8324A` |
| Sakura 桜 | white / red, ebi purple, purple or futa-ai: "various theories" | 11th to 3rd month | [Kotobank, 桜襲](https://kotobank.jp/word/%E6%A1%9C%E8%A5%B2) | `#F2EEE4` / `#E07A92` |
| Yanagi 柳 | white / 青 green | Winter to spring | [Kotobank, 柳襲](https://kotobank.jp/word/%E6%9F%B3%E8%A5%B2); in use by 913 | `#F2EEE4` / `#7BA25A` |
| Tsubo-sumire 壺菫 | purple / pale 青 | Not stated (spring flower) | 胡曹抄, in [Costume Museum 541](https://costume.iz2.or.jp/color/541.html) | `#6F4A8E` / `#A9C49A` |
| Yamabuki 山吹 | pale kuchiba / yellow | Not stated (spring) | [Kotobank, 山吹襲](https://kotobank.jp/word/%E5%B1%B1%E5%90%B9%E8%A5%B2) | `#E0A45A` / `#E9C53C` |
| Fuji 藤 | pale purple / ao-kuchiba; another text: / moegi | 3rd and 4th months | 胡曹抄; 岷江入楚, in [Costume Museum 469](https://costume.iz2.or.jp/color/469.html) | `#B3A3CF` / `#A59A48` or `#7BA23F` |
| Tsutsuji 躑躅 | five robes: three graded reds, two greens | 4th month | 満佐須計装束抄, in [Costume Museum 468](https://costume.iz2.or.jp/color/468.html) | `#C0283A` `#D9596A` `#EBA0A6` / `#4F7F4A` `#93B881` |
| Unohana 卯の花 | white / 青 green | Early summer | [Costume Museum 462](https://costume.iz2.or.jp/color/462.html) | `#F2EEE4` / `#5E8A4A` |
| Ōchi 楝 | pale purple / 青 green | About the 5th month | [Costume Museum 463](https://costume.iz2.or.jp/color/463.html) | `#B3A3CF` / `#5E8A4A` |
| Hanatachibana 花橘 | kuchiba orange / 青 green | 4th and 5th months | 後照念院装束抄, 胡曹抄, in [Costume Museum 461](https://costume.iz2.or.jp/color/461.html) | `#D98A3A` / `#5E8A4A` |
| Kakitsubata 杜若 | futa-ai / moegi; or pale moegi / pale kōbai | Not stated (early summer flower) | [Kotobank, 杜若](https://kotobank.jp/word/%E6%9D%9C%E8%8B%A5) | `#70649A` / `#1F5A43` |
| Nadeshiko 撫子 | kōbai / 青 green; or both red | Summer | [Kotobank, 撫子](https://kotobank.jp/word/%E6%92%AB%E5%AD%90) | `#E07A92` / `#5E8A4A` |
| Kikyō 桔梗 | futa-ai / 青 green | 5th and 6th months | 物具装束鈔, in [Costume Museum 471](https://costume.iz2.or.jp/color/471.html) | `#70649A` / `#5E8A4A` |
| Ominaeshi 女郎花 | green warp with yellow weft / moegi | 7th month | 河海抄, 装束集成, in [Costume Museum 465](https://costume.iz2.or.jp/color/465.html) | `#CFC23E` / `#7BA23F` |
| Hagi 萩 | suō / moegi or green; reversed in some summer versions | Autumn | [Kotobank, 萩](https://kotobank.jp/word/%E8%90%A9) | `#8E354A` / `#5E8A4A` |
| Susuki 薄 | green over three graded suō, white lining | Autumn | 満佐須計装束抄, in [Costume Museum 460](https://costume.iz2.or.jp/color/460.html) | `#5E8A4A` / `#7A2E3C` `#A8586A` `#D09AA4` `#F2EEE4` |
| Hatsu-momiji 初紅葉 | moegi / paler, yellowish moegi | Early autumn | [Costume Museum 503](https://costume.iz2.or.jp/color/503.html) | `#7BA23F` / `#B9CB7A` |
| Momiji 紅葉 | red / 青 green; or red / deep red | Autumn | [Kotobank, 紅葉襲](https://kotobank.jp/word/%E7%B4%85%E8%91%89%E8%A5%B2) | `#C0283A` / `#5E8A4A` |
| Haji-momiji 櫨紅葉 | suō / yellow. As robes: yellow, yamabuki, red, suō | From the 1st of the 10th month (robes) | 胡曹抄; 満佐須計装束抄, in [Costume Museum 467](https://costume.iz2.or.jp/color/467.html) | `#8E354A` / `#E3B23C` |
| Kiku 菊 | white robe over white, white, pale purple, pale purple, purple | Autumn | [Kotobank, 菊襲](https://kotobank.jp/word/%E8%8F%8A%E8%A5%B2) | `#F2EEE4` `#B3A3CF` `#6F4A8E` |
| Utsuroi-giku 移菊 | pale purple / green; or white / purple | Autumn (late chrysanthemum) | 雁衣抄; Yamashina house, in [Costume Museum 505](https://costume.iz2.or.jp/color/505.html) | `#B3A3CF` / `#5E8A4A` |
| Kareno 枯野 | yellow / pale 青 | Winter; *Pillow Book* lists it for autumn | [Kotobank, 枯野](https://kotobank.jp/word/%E6%9E%AF%E9%87%8E) | `#D8B24A` / `#A9C49A` |
| Matsu-gasane 松襲 | moegi / purple; or 青 / purple. Robes: two suō, then moegi, then red | All year, by [ja.wikipedia, かさねの色目](https://ja.wikipedia.org/wiki/%E3%81%8B%E3%81%95%E3%81%AD%E3%81%AE%E8%89%B2%E7%9B%AE) | 満佐須計装束抄, in [Kotobank, 松襲](https://kotobank.jp/word/%E6%9D%BE%E8%A5%B2) | `#5E8A4A` / `#6F4A8E` |
| Hiwada 檜皮 | suō / futa-ai; another text: red / white | All year | 雁衣抄, 満佐須計装束抄, in [Costume Museum 473](https://costume.iz2.or.jp/color/473.html) | `#8E354A` / `#70649A` |

- The same pair can change its name with the season: white over moegi is *yanagi* in spring and *unohana* in summer; turned over, moegi over white is *tokusa* 木賊 all year — [ja.wikipedia, 色目](https://ja.wikipedia.org/wiki/%E8%89%B2%E7%9B%AE).

**Gradations**

| Term | What it does | Source |
|---|---|---|
| Nioi 匂 | Steps of one colour from deep to pale through the stack, e.g. 紅の匂, 萌黄の匂 | [ja.wikipedia, かさねの色目](https://ja.wikipedia.org/wiki/%E3%81%8B%E3%81%95%E3%81%AD%E3%81%AE%E8%89%B2%E7%9B%AE), [Sengoku Daimyo](https://sengokudaimyo.com/garb/kasane-no-irome) |
| Usuyō 薄様 | As nioi, but fading into white | Same two pages |
| Susogo 裾濃 | Pale at the top, deeper toward the hem; also in armour lacing | [Kotobank, 裾濃](https://kotobank.jp/word/%E8%A3%BE%E6%BF%83) |
| Murago 村濃 | One colour in irregular dark and light patches | [Kotobank, 村濃](https://kotobank.jp/word/%E6%9D%91%E6%BF%83) |
| Ungen 繧繝 | One hue in clear stepped bands, dark to light and back, in red, blue, green and purple; temple painting, brocade, tatami edging. First record 780 | [Kotobank, 繧繝](https://kotobank.jp/word/%E7%B9%A7%E7%B9%9D) |

### Inferences
- Ungen has hard steps; susogo is a smooth ramp. In code: ungen = 4 or 5 flat bands, susogo = a gradient along one axis, murago = low-frequency noise on lightness only.
- For two thin silks, mix about a quarter of the lining colour into the outer colour. White over red then looks pale pink, which is the point of *sakura*.
- A kasane pair suits a panel or a cord-and-cloth choice. It was never a lacquer scheme, so call such a skin "new, after the kasane".

### Gaps
- The texts themselves and Nagasaki's *かさねの色目* were not opened. Months are missing where no source gave them.
- The plain 雪の下 robe set (three reds under two whites) differs from the cloth pair above; see [Sengoku Daimyo](https://sengokudaimyo.com/garb/kasane-no-irome).

## 3. What do the lacquers look like, and which colours were not possible?

### Takeaway
Until the 19th century lacquer came in black, red, yellow, green and brown. Pure blue, violet and clean white were out of reach. The game's black and red are authentic, its gold dust is close to a real technique, and its **indigo lacquer is modern**. The historical near-relative is 青漆, a deep green.

### Cited Findings
- Only five natural pigment colours were in traditional use: red, black, yellow, green, brown. White and neutral tints are made chemically since Meiji — [JAANUS, urushi-nuri](https://projects.mcah.columbia.edu/jaanus/node/360). English Wikipedia says the same, without a citation there — [Japanese lacquerware](https://en.wikipedia.org/wiki/Japanese_lacquerware).
- **White.** Titanium white and lake pigments for lacquer were invented in modern times (Meiji, according to this encyclopedia) — [Kotobank, 漆工芸](https://kotobank.jp/word/%E6%BC%86%E5%B7%A5%E8%8A%B8). The word 白漆 is known from 1603-04, research on it began in 1887, and a near-white was reached in 1929 — [Kotobank, 白漆](https://kotobank.jp/word/%E7%99%BD%E6%BC%86). Before that, white needed oil paint (密陀絵), because lacquer could not give it — [Kotobank, 密陀絵](https://kotobank.jp/word/%E5%AF%86%E9%99%80%E7%B5%B5). JAANUS does mention a white colour in early 17th-century Jōhana-nuri; how it was made is not explained.
- **Green called blue.** 青漆 (*seishitsu*) is a blue-green lacquer; the word is known from about 1416 — [Kotobank, 青漆](https://kotobank.jp/word/%E9%9D%92%E6%BC%86). It was yellow lacquer (orpiment) plus indigo and looks green — [ja.wikipedia, 漆](https://ja.wikipedia.org/wiki/%E6%BC%86).
- **Indigo.** Deep green Aizu *seikō-nuri* 青光塗 (Edo to Meiji) was mixed from a yellow orpiment lacquer and an **indigo-coloured lacquer**. The craft died out when the materials became hard to get, and the prefecture has remade it — [Fukushima Prefecture research report no. 3](https://www.pref.fukushima.lg.jp/uploaded/attachment/744225.pdf).
- **Yellow.** The word 黄漆 appears in 1511 — [Kotobank, 黄漆](https://kotobank.jp/word/%E9%BB%84%E6%BC%86). Wikipedia dates orpiment yellow lacquer to Edo — [ja.wikipedia, 漆](https://ja.wikipedia.org/wiki/%E6%BC%86).
- **Wide colour range:** only with the 20th-century pigments — [ja.wikipedia, 漆](https://ja.wikipedia.org/wiki/%E6%BC%86).

| Finish | What it is | sRGB **[ours]**: base; detail | Source |
|---|---|---|---|
| Kuro-urushi 黒漆 | Clear lacquer with soot, from about Edo blackened with iron. Turns dark brown over centuries | `#14100F`; aged `#2A1A14` | [Kotobank, 黒漆](https://kotobank.jp/word/%E9%BB%92%E6%BC%86), [ja.wikipedia, 漆](https://ja.wikipedia.org/wiki/%E6%BC%86) |
| Rō-iro 蝋色塗 | Black or coloured lacquer polished with charcoal, then deer-horn powder, to a deep mirror | `#0C0A0B`; sharp pale reflection | [Kotobank, 蝋色塗](https://kotobank.jp/word/%E8%9D%8B%E8%89%B2%E5%A1%97) |
| Shu-urushi 朱漆 | Cinnabar red; a high-rank vessel colour in 927 | `#A8321F`; light `#C4452E` | [Kotobank, 朱漆](https://kotobank.jp/word/%E6%9C%B1%E6%BC%86) |
| Bengara 弁柄漆 | Iron oxide red, duller and browner; also sold as 朱漆 | `#7A2E22` | [Kotobank, 朱漆](https://kotobank.jp/word/%E6%9C%B1%E6%BC%86) |
| Urumi-shu 潤朱 | Blackish vermilion, chestnut to azuki | `#5E2620` | [Kotobank, 潤朱](https://kotobank.jp/word/%E6%BD%A4%E6%9C%B1), [ja.wikipedia, 漆](https://ja.wikipedia.org/wiki/%E6%BC%86) |
| Tame-nuri 溜塗 | Clear brown lacquer over a bengara red middle coat; over vermilion it is *shudame* | `#4A1A12`; edges, where the coat is thin, `#8A2E1A` | [Kotobank, 溜塗](https://kotobank.jp/word/%E6%BA%9C%E5%A1%97) |
| Shunkei-nuri 春慶塗 | Wood tinted yellow or red, then clear lacquer; the grain shows | Yellow `#C0832C`; red `#9C4426` | [Kotobank, 春慶塗](https://kotobank.jp/word/%E6%98%A5%E6%85%B6%E5%A1%97) |
| Negoro-nuri 根来塗 | Red over black, worn through by use; later imitated on purpose | `#98301F` with `#16100E` at edges | [Kotobank, 根来塗](https://kotobank.jp/word/%E6%A0%B9%E6%9D%A5%E5%A1%97) |
| Tsugaru-nuri 津軽塗 | Layers of coloured lacquer dabbed on, then ground flat: marbled spots in green, red, yellow, brown | `#1A1412`, `#9E3322`, `#4A5A34`, `#B8862E` | [Kotobank, 津軽塗](https://kotobank.jp/word/%E6%B4%A5%E8%BB%BD%E5%A1%97), [JAANUS](https://projects.mcah.columbia.edu/jaanus/node/360) |
| Wakasa-nuri 若狭塗 | Eggshell or husk pattern, colour, gold or silver leaf, then ground flat | `#17110F` with gold, red, green | [Kotobank, 若狭塗](https://kotobank.jp/word/%E8%8B%A5%E7%8B%AD%E5%A1%97) |
| Fuki-urushi 拭漆 | Raw lacquer wiped on and off; brown, grain visible | `#6E4426` | [Kotobank, 拭漆](https://kotobank.jp/word/%E6%8B%AD%E6%BC%86) (method only) |
| Byakudan-nuri 白檀塗 | Clear lacquer over gold leaf: glowing red-gold | `#B4662A` | [Kotobank, 白檀塗](https://kotobank.jp/word/%E7%99%BD%E6%AA%80%E5%A1%97), [ja.wikipedia, 漆](https://ja.wikipedia.org/wiki/%E6%BC%86) |
| Seishitsu 青漆 | Deep green | `#23402F`; light `#3F6248` | [Kotobank, 青漆](https://kotobank.jp/word/%E9%9D%92%E6%BC%86), Fukushima report above |

**The game's lacquers** (sRGB computed from the code's linear values **[calc]**)

| Game | Now | Verdict | Better value **[ours]** |
|---|---|---|---|
| Black | `#130F12` | Authentic; very slightly violet | `#14100F`, a warm black |
| Red | `#8E1F19` | Authentic family, between vermilion and bengara | Vermilion `#A8321F`; keep the dark one as bengara `#7A2E22` |
| Indigo | `#1F345F` | Not a historical koto finish that we could find | Keep as "modern", but darker: `#1B2233`. Historical choice: green `#23402F` |
| Gold dust | body `#1B110E`, flakes `#E7B561` | Good. Like *hirame-ji* or *nashiji* (section 4) | For nashiji, make the space between flakes amber `#643A14`, not black |

### Inferences
- "Not possible" means as body lacquer. Blue and white could be had on lacquerware through shell, oil paint, eggshell, silver or inlay.
- Red lacquer freshly made is browner and grows brighter as the clear part gains transparency. That is common craft knowledge, not sourced here.

### Gaps
- No measured colour (L\*a\*b\*) of lacquer films was found; all lacquer hex values are our estimates and should be set against museum photographs by eye.
- No source says outright "no indigo koto existed".

## 4. How does maki-e gold behave, and what do shell and inlay look like?

### Takeaway
Classical maki-e gets its tones from **how densely** gold is strewn, not from different golds. The koto at Kasuga Taisha is the encyclopedia's own example of this. Use one gold, vary its coverage, and add at most a paler gold-silver alloy and a dulled silver.

### Cited Findings
- *Makibokashi* 蒔暈し, graded strewing, appeared in Heian times, and the late-Heian koto 懸崖蒔絵箏 of Kasuga Taisha is named as outstanding for it — [Kotobank, 蒔絵](https://kotobank.jp/word/%E8%92%94%E7%B5%B5).
- Powders: gold, silver, aogin, pewter, rarely copper or platinum — [Kotobank, 蒔絵](https://kotobank.jp/word/%E8%92%94%E7%B5%B5).

| Term | Look | Draw it as **[ours]** | Source |
|---|---|---|---|
| Togidashi 研出 | Lacquered over and ground flush; design lies in the surface | Soft dotted edges, no relief | [Kotobank, 蒔絵](https://kotobank.jp/word/%E8%92%94%E7%B5%B5) |
| Hira 平 | Fine powder on a drawn design, nearly flat | Solid gold, crisp edge | [Kotobank, 蒔絵](https://kotobank.jp/word/%E8%92%94%E7%B5%B5) |
| Taka 高 | Built up in relief first | Light upper edge, dark lower edge | [Kotobank, 蒔絵](https://kotobank.jp/word/%E8%92%94%E7%B5%B5) |
| Nashiji 梨子地 | Flakes under yellowish clear lacquer, like pear skin. From Kamakura; patchy and spotted kinds in Edo | Amber ground `#643A14`, dots `#D9A441` | [Kotobank, 梨子地](https://kotobank.jp/word/%E6%A2%A8%E5%AD%90%E5%9C%B0), [Kotobank, 梨子地漆](https://kotobank.jp/word/%E6%A2%A8%E5%AD%90%E5%9C%B0%E6%BC%86) |
| Hirame-ji 平目地 | Flat flakes, thin, medium or dense | Larger irregular flakes on black | [Kotobank, 平目地](https://kotobank.jp/word/%E5%B9%B3%E7%9B%AE%E5%9C%B0) |
| Ikakeji 沃懸地 | Powder so dense that the ground is gold; from Heian | `#C39A4A`, slightly grainy | [Kotobank, 沃懸地](https://kotobank.jp/word/%E6%B2%83%E6%87%B8%E5%9C%B0) |
| Kirikane 切金 (lacquer) | Gold or silver squares of about 1 mm set one by one | Small square tiles with gaps, never evenly tiled | [Kotobank, 切金](https://kotobank.jp/word/%E5%88%87%E9%87%91) |
| Kirikane 截金 (Buddhist art) | Foil cut in hair-thin strips laid as patterns: shippō, hemp leaf, swastika fret | Lines 1 to 1.5 px, constant width | [Kotobank, 切金](https://kotobank.jp/word/%E5%88%87%E9%87%91) |
| Tsukegaki 付描 | Raised gold line, drawn in one go | Bright outline `#E8C878` | [Kotobank, 蒔絵](https://kotobank.jp/word/%E8%92%94%E7%B5%B5) |
| Harigaki 針描 | Lines scratched through half-dry gold: leaf veins | Thin lines in the ground colour | [Kotobank, 高台寺蒔絵](https://kotobank.jp/word/%E9%AB%98%E5%8F%B0%E5%AF%BA%E8%92%94%E7%B5%B5) |
| E-nashiji 絵梨子地 | Nashiji inside a motif, in Kōdaiji style, beside flat gold | Fill some leaves with dots, others solid | [Kotobank, 高台寺蒔絵](https://kotobank.jp/word/%E9%AB%98%E5%8F%B0%E5%AF%BA%E8%92%94%E7%B5%B5) |
| Hyōmon 平文 | Sheet gold or silver cut to shape, set in the lacquer and ground out; the Shōsō-in has a *qin* in gold and silver hyōmon | Flat bright shape, fine engraved lines | [Kotobank, 平文](https://kotobank.jp/word/%E5%B9%B3%E6%96%87) |

**Metals**

| Metal | Facts | sRGB |
|---|---|---|
| Gold, bare | — | `#FFD891` as the mirror colour in a renderer — [Google Filament](https://google.github.io/filament/Filament.md.html) |
| Gold in maki-e, flat picture | — | Light `#E8C878`, mid `#D2A94F`, dark `#9A6A24` **[ours]** |
| Gold leaf grades | 四号色 94.4% gold (22.7 K), 仲色 90.9% (21.8 K), 三歩色 75.5% (18.1 K), 水色 59.7% (14.3 K), the rest mostly silver — [ja.wikipedia, 金箔](https://ja.wikipedia.org/wiki/%E9%87%91%E7%AE%94); karat **[calc]** | More silver = paler and greener |
| Aogin 青金 | Gold with about 20% silver, greenish from about 30%. In lacquer from the 12th century — [Kotobank, 青金](https://kotobank.jp/word/%E9%9D%92%E9%87%91), [Kotobank, 蒔絵](https://kotobank.jp/word/%E8%92%94%E7%B5%B5) | `#B5AD72` **[ours]** |
| Silver | Bluish-white when new; turns to black sulphide — [Kotobank, 銀](https://kotobank.jp/word/%E9%8A%80). Ibushi-gin 燻し銀: dull grey silver — [Kotobank, 燻し銀](https://kotobank.jp/word/%E7%87%BB%E3%81%97%E9%8A%80) | New `#F7F4E8` (Filament); worn `#A8A498`; tarnished `#4A4642` **[ours]** |
| Shibuichi 四分一 | Originally 3 parts copper, 1 part silver. "Silver-grey" in one dictionary, "dark brown" in another — [Kotobank, 四分一](https://kotobank.jp/word/%E5%9B%9B%E5%88%86%E4%B8%80) | `#7E7A72` **[ours]** |
| Shakudō 赤銅 | Copper with 3 to 4% gold (one source 6 to 7%), patinated violet-black — [Kotobank, 赤銅](https://kotobank.jp/word/%E8%B5%A4%E9%8A%85) | `#231C26` **[ours]** |

**Shell, mosaic and tortoiseshell**
- Raden 螺鈿 uses abalone, turban shell 夜光貝 and pearl shell. Thin shell is called *aogai* 青貝 from its bluish sheen; some pieces are painted on the back. Thin Ming-style work came in Muromachi — [Kotobank, 螺鈿](https://kotobank.jp/word/%E8%9E%BA%E9%88%BF).
- The colour is interference in thin crystal layers, not pigment — [ja.wikipedia, 真珠層](https://ja.wikipedia.org/wiki/%E7%9C%9F%E7%8F%A0%E5%B1%A4).
- Mokuga 木画: dark shitan and ebony, yellow boxwood, ivory and green-dyed antler fitted as checks, arrow feathers or pavement. It lived on as ornament on court koto, with traces in Edo koto — [Kotobank, 木画](https://kotobank.jp/word/%E6%9C%A8%E7%94%BB).
- Tortoiseshell grades run from pale (白甲) through amber (あめ甲) and mottled (斑甲) to black (黒甲); pale is dearest in Japan — [Kotobank, 鼈甲](https://kotobank.jp/word/%E9%BC%88%E7%94%B2). Koto ends often carry it over gold leaf — [Rekihaku 2021](https://www.rekihaku.ac.jp/event/2021_exhibitions_tokushu_kisyu.html) (from the earlier notes, not reopened).

### Inferences
- **Grading gold in code:** keep the hue fixed and change the number of dots, for example 90% cover at the crest of a hill and 10% at its foot. A smooth gradient from yellow to brown looks like printed foil, not maki-e.
- **Shell in a fixed picture [ours]:** thick turban shell: white `#E9E4D8` with faint pink `#E3C4CC` and green `#BFDCC8`. Thin aogai: each small piece one flat colour from `#3F8FA8`, `#4FB39A`, `#7A6FB8`, `#C77FA6`. Change hue from piece to piece, not as a rainbow across the whole. With real angle light, let hue move from green-blue to violet-pink.
- **Tortoiseshell over gold leaf [ours]:** base `#C98A35`, blots `#5A2A14`, edges soft.

### Gaps
- *Okihirame* 置平目 (single flakes set by hand) was not found in a source.
- No source gave hues by angle for yakō-gai against awabi, or measured colours of aogin powder.

## 5. What colour is the wood of a real koto?

### Takeaway
A real koto is a mid to dark brown with raised grain and a low sheen, not orange. The game's three browns are in the right range but a little red. Bare new paulownia is pale and grey-beige, and light strings vanish on it.

### Cited Findings
- Paulownia heartwood is a pale greyish brown, sometimes reddish or purplish — [The Wood Database](https://www.wood-database.com/paulownia/); "pale yellow or pale purple" — [Kotobank, 桐](https://kotobank.jp/word/%E6%A1%90).
- *Yakigiri* 焼桐: the surface is charred and the grain washed out so that it stands up — [Kotobank, 焼桐](https://kotobank.jp/word/%E7%84%BC%E6%A1%90). Koto are seared with hot irons, brushed and waxed ([earlier notes, section 1](../Koto%20history%20construction%20and%20music/construction_and_craft.md), citing [Kougeihin](https://kougeihin.jp/craft/1415/)).
- Shitan 紫檀: blackish with a red-purple cast — [Kotobank, 紫檀](https://kotobank.jp/word/%E7%B4%AB%E6%AA%80). Karin 花梨: red to pale reddish brown — [Kotobank, 花梨](https://kotobank.jp/word/%E8%8A%B1%E6%A2%A8). Kōki 紅木 is *Pterocarpus santalinus* heartwood, prized for shamisen necks — [Kotobank, 紅木](https://kotobank.jp/word/%E7%B4%85%E6%9C%A8) (no colour given).
- Strings were once dyed yellow, sometimes blue or red; undyed white is preferred today. Old ji were of hard imported wood, some with maki-e — [ja.wikipedia, 箏](https://ja.wikipedia.org/wiki/%E7%AE%8F).

| Material | sRGB **[ours]** |
|---|---|
| New bare paulownia | `#C9A77C`, or greyer `#BFA88A` |
| Seared and waxed, new | `#7A5236`; grain lines `#4A2E1E` |
| Old, much handled | `#4E3424`; grain lines `#2E1C14` |
| Kōki, polished | `#5A1F1A` |
| Shitan | `#3B1C1E` |
| Karin | `#94492E` |
| Ivory | New `#EFE8D6`; old `#E0CDA0` |
| Game today **[calc]** | Flat `#8E603D`, straight `#A27750`, swirl `#895232` |

### Inferences
- The gold, rose and sky strings in the game echo the old yellow, red and blue dyed strings. Yellow has the best claim.
- For an older instrument, use less saturation and more contrast between grain and field, not a redder brown.

### Gaps
- No measured colour of a koto was found. The wood values are estimates.

## 6. Which strings and bridges read well on each body, and what keeps gold quiet?

### Takeaway
Light strings and ivory ji work on every dark body. Red ji fail on red, green, indigo and brown. Gold ji are borderline on vermilion and mid-brown. Nothing light works on pale wood or a gold body.

### Cited Findings
- Graphics that a user must see need at least 3:1 contrast with what is next to them — [W3C, WCAG 2.2, non-text contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html).

Contrast of our hex values **[calc]**:

| Body | White silk `#EDE6D6` | Yellow-dyed silk `#E3C46A` | Ivory `#E6DABD` | Gold `#D2A94F` | Red lacquer `#B23A2A` | Shitan `#3B1C1E` | Black lacquer `#14100F` |
|---|---|---|---|---|---|---|---|
| Black urushi `#14100F` | 15.2 | 11.1 | 13.6 | 8.6 | 3.2 | 1.2 | 1.0 |
| Vermilion urushi `#A8321F` | 5.4 | 3.9 | 4.8 | 3.0 | 1.1 | 2.3 | 2.8 |
| Tame-nuri `#4A1A12` | 11.7 | 8.5 | 10.4 | 6.6 | 2.4 | 1.1 | 1.3 |
| Deep green 青漆 `#23402F` | 9.2 | 6.7 | 8.2 | 5.2 | 1.9 | 1.3 | 1.7 |
| Near-black indigo `#1B2233` | 12.8 | 9.3 | 11.4 | 7.2 | 2.7 | 1.0 | 1.2 |
| Seared kiri, mid `#7A5236` | 5.5 | 4.0 | 4.9 | 3.1 | 1.1 | 2.3 | 2.8 |
| Seared kiri, dark `#4E3424` | 9.2 | 6.7 | 8.2 | 5.2 | 1.9 | 1.3 | 1.7 |
| New pale kiri `#C9A77C` | 1.8 | 1.3 | 1.6 | 1.0 | 2.6 | 6.8 | 8.4 |
| Gold ground `#C39A4A` | 2.1 | 1.5 | 1.9 | 1.2 | 2.3 | 5.9 | 7.2 |

The game's present colours **[calc]**. Cream strings `#EDDEB8`: black 14.2, red 6.7, indigo 9.2, flat brown 4.0, straight brown 3.0. Gold, rose and sky strings on the straight grain: 2.7, 2.7, 2.9. Red ji `#B5382D`: black 3.2, indigo 2.1, red 1.5, browns 1.1 to 1.5, before the code lightens them. Gold ji on browns: 2.1 to 3.3.

**What is combined with gold**
- Kōdaiji maki-e: black on one half of a box, nashiji on the other, flat gold autumn grasses with scratched veins; aogin is also named as a material — [Kotobank, 高台寺蒔絵](https://kotobank.jp/word/%E9%AB%98%E5%8F%B0%E5%AF%BA%E8%92%94%E7%B5%B5).
- Heian kirikane balances metal with colour; Kamakura work is finer and sometimes overworked — [Kotobank, 切金](https://kotobank.jp/word/%E5%88%87%E9%87%91).
- Clear red over dense gold gives *shukin* 朱金 — [Kotobank, 蒔絵](https://kotobank.jp/word/%E8%92%94%E7%B5%B5).

### Inferences
- Aim for 4.5:1 for strings, because they are only a few pixels wide; 3:1 for ji. The game's own floor of 2 for ji is low.
- The ratio is for flat colours. A polished coat mirrors the sky, so check light strings against the highlight too.
- Gold stays quiet when it covers little (about 10 to 25% of a panel), when the ground is dark and warm, and when its neighbour is another gold, aogin or dull silver. Add one colour at most. Bright red with yellow gold is festive, not quiet.
- A gold-ground panel is loud. Keep the figures on it dark and few.

### Gaps
- Which ground colours were usual in gold brocade: [Kotobank, 金襴](https://kotobank.jp/word/%E9%87%91%E8%A5%B4) says only that kinds are named by ground colour.

## 7. Ten complete palettes (all proposals)

### Takeaway
Every palette reaches at least 6:1 for strings and 5:1 for ji. Hex values are **[ours]**; the source is for the idea, not for the numbers.

### Cited Findings

| Palette | Body | Panel ground | Figure 1 | Figure 2 | Figure 3 | Ji | String | String : body | Ji : body | Figure 1/2/3 : ground |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 Kasuga gold | `#14100F` | `#14100F` | `#D2A94F` | `#B5AD72` | `#A8A498` | `#E6DABD` | `#E3C46A` | 11.1 | 13.6 | 8.6 / 8.3 / 7.6 |
| 2 Negoro | `#98301F` | `#16100E` | `#B23A2A` | `#7A2E22` | `#D2A94F` | `#E6DABD` | `#EDE6D6` | 6.1 | 5.4 | 3.2 / 2.0 / 8.5 |
| 3 Aizu green | `#23402F` | `#1A2E22` | `#D2A94F` | `#C9563C` | `#C9982F` | `#E6DABD` | `#EDE6D6` | 9.2 | 8.2 | 6.5 / 3.3 / 5.5 |
| 4 Kōdaiji split | `#14100F` | `#643A14` | `#D2A94F` | `#B5AD72` | `#14100F` | `#D2A94F` | `#EDE6D6` | 15.2 | 8.6 | 4.4 / 4.3 / 1.9 |
| 5 Yamada plain | `#6B4630` | `#3B1C1E` | `#E6DABD` | `#B5742A` | `#D8A24A` | `#E6DABD` | `#EDE6D6` | 6.6 | 5.9 | 11.0 / 4.0 / 6.7 |
| 6 Haji-momiji | `#4A1A12` | `#6A2030` | `#E3B23C` | `#E0913A` | `#D9624A` | `#E6DABD` | `#E3C46A` | 8.5 | 10.4 | 5.7 / 4.4 / 3.1 |
| 7 Fuji | `#1A1218` | `#3F2B4F` | `#B3A3CF` | `#7BA23F` | `#EDE6D6` | `#E6DABD` | `#EDE6D6` | 14.8 | 13.2 | 5.4 / 4.2 / 10.1 |
| 8 Kakitsubata | `#14100F` | `#C39A4A` | `#34408A` | `#24553C` | `#5B3A78` | `#E6DABD` | `#EDE6D6` | 15.2 | 13.6 | 3.6 / 3.3 / 3.5 |
| 9 Kareno | `#4E3424` | `#503A1C` | `#D8B24A` | `#A9C49A` | `#A8A498` | `#E6DABD` | `#EDE6D6` | 9.2 | 8.2 | 5.3 / 5.6 / 4.3 |
| 10 Kachi-iro (new) | `#1B2233` | `#141A28` | `#D2A94F` | `#A8A498` | `#8CB4CE` | `#E6DABD` | `#EDE6D6` | 12.8 | 11.4 | 7.9 / 7.0 / 7.9 |

| Palette | Source of the idea | Notes |
|---|---|---|
| 1 Kasuga gold | Late Heian koto 懸崖蒔絵箏, known for graded gold — [Kotobank, 蒔絵](https://kotobank.jp/word/%E8%92%94%E7%B5%B5) | Gold, aogin, dull silver by density only. Yellow strings after the old dyed silk — [ja.wikipedia, 箏](https://ja.wikipedia.org/wiki/%E7%AE%8F). We have not checked which metals are on this koto |
| 2 Negoro | Red worn through to black — [Kotobank, 根来塗](https://kotobank.jp/word/%E6%A0%B9%E6%9D%A5%E5%A1%97) | Panel black, red showing in worn patches; one small gold crest. Figure 2 is meant as a shadow |
| 3 Aizu green | 青光塗, deep green — [Fukushima report](https://www.pref.fukushima.lg.jp/uploaded/attachment/744225.pdf) | Red, yellow and green figures with cut gold leaf are known from Aizu painting, on red and black ware ([search extract](https://www-pref-fukushima-lg-jp.cache.yimg.jp/uploaded/attachment/650300.pdf)); the mix with a green body is ours |
| 4 Kōdaiji split | 高台寺蒔絵, split ground — [Kotobank, 高台寺蒔絵](https://kotobank.jp/word/%E9%AB%98%E5%8F%B0%E5%AF%BA%E8%92%94%E7%B5%B5) | Half amber nashiji, half black `#14100F` along a zigzag. Figure 3 is that black half, so its low ratio is intended |
| 5 Yamada plain | Koto since Yamada Kengyō with little decoration — [ja.wikipedia, 箏](https://ja.wikipedia.org/wiki/%E7%AE%8F) | Hardwood, ivory, tortoiseshell over gold. The most believable modern koto |
| 6 Haji-momiji | Kasane 櫨紅葉, suō and yellow — [Costume Museum 467](https://costume.iz2.or.jp/color/467.html) | Tame-nuri body; autumn |
| 7 Fuji | Kasane 藤, pale purple and moegi — [Costume Museum 469](https://costume.iz2.or.jp/color/469.html) | Panel must be cloth, not lacquer: violet lacquer is modern |
| 8 Kakitsubata | Kasane 杜若, futa-ai and moegi — [Kotobank, 杜若](https://kotobank.jp/word/%E6%9D%9C%E8%8B%A5) | On a gold ground like a folding screen. Give the flowers thin dark outlines |
| 9 Kareno | Kasane 枯野, yellow and pale green — [Kotobank, 枯野](https://kotobank.jp/word/%E6%9E%AF%E9%87%8E) | Seared wood body, withered grasses; winter |
| 10 Kachi-iro | 褐色, the warriors' "victory" indigo — [Kotobank, 褐色](https://kotobank.jp/word/%E8%A4%90%E8%89%B2) | New design. Blue lacquer is modern, so label it so |

### Inferences
- Palettes 1, 4 and 5 are the safest for Japanese eyes. 2 and 3 are authentic lacquers but not documented here on a koto. 6 to 9 are cloth colours moved to a koto. 10 is openly new.
- For a cheap first step: change the red, add green, darken the indigo. Each is one line of code.

### Gaps
- None of the palettes was checked against a colour-managed photograph of its object.
- *Kakitsubata* on gold will remind people of Ogata Kōrin's screens; those were not researched here. Other notes may cover Rinpa.
