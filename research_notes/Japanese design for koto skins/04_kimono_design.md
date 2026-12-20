# Kimono and obi design as a system of placement rules, and what carries over to a koto

Written 20 December 2026. All links were opened unless marked "[search extract]". Wikipedia is marked "[Wikipedia]" and shops or lifestyle magazines "[magazine]": use these as weaker evidence. The shared web-search budget ran out before every point was checked, so the gaps are real gaps, not proof that nothing exists.

**The most useful source** is Satō Yasuko's 佐藤泰子 study of where the pattern sits on Edo robes, *Kinsei moyō kosode kō* 近世模様小袖考 (Bunka, about 1980: no date on the pages, newest work cited 1979). I read it from the scanned pages. Called "Satō" below: [Satō PDF](https://bunka.repo.nii.ac.jp/record/254/files/001031111_15.pdf).

**Coordinates used for the koto.** *s* = cm from the right tip (head). *y* = cm from the player's edge, 0 to 25. From the game code (`docs/koto-model.js`): right end bridge at s = 9, left one at s = 174, string 13 nearest the player, string 1 farthest.

## 1. What are the placement types, and how much stays empty?

### Takeaway
Rank follows placement, not richness: the more formal garments put one continuous picture low and leave the rest plain, and the informal ones repeat a small pattern everywhere. Real numbers exist for two layouts: the Kanbun robe is called a "seven to three" composition (七三構成), and Edo hem patterns were named by their height, 3 to 8 *sun* (about 9 to 24 cm).

### Cited Findings

**Types**

| Type | Where the pattern sits | Source |
|---|---|---|
| Kurotomesode 黒留袖 | Black, five crests; picture only around the hem, joined over the seams; upper body plain | [Kininaru](https://terukosan.com/black-vs-colored-tomesode/) [blog], [YNU kimono project](https://kimono-bunka.ynu.ac.jp/kimono_en.html) |
| Irotomesode 色留袖 | Same layout on a colour; with five crests equal in rank to the black one | same two |
| Furisode 振袖 | Historical forms: all over (総模様), from the waist (腰高), hem (裾), Edo-zuma, tsuma. Today free | [Furisode](https://ja.wikipedia.org/wiki/振袖) [Wikipedia] |
| Hōmongi 訪問着 | Picture above and below the obi, all of it joined over the seams (*eba* 絵羽). Drawn on a tacked-together garment, then unpicked and dyed | [Hōmongi](https://ja.wikipedia.org/wiki/訪問着) [Wikipedia], [Precious](https://precious.jp/articles/-/64113) [magazine] |
| Tsukesage 付け下げ | Separate motifs placed on the bolt, turned at shoulder and sleeve tops so that all point up when worn | [Precious](https://precious.jp/articles/-/64113) [magazine] |
| Iromuji 色無地 | One colour, not black. With a crest it can be formal | [Iromuji](https://ja.wikipedia.org/wiki/色無地) [Wikipedia] |
| Edo-komon 江戸小紋 | Tiny one-colour pattern that looks plain from afar. The "three ranks" (三役) are *same* 鮫, *gyōgi* 行儀, *kakutōshi* 角通し | [Edo-komon](https://ja.wikipedia.org/wiki/江戸小紋) [Wikipedia] |
| Komon 小紋 | Repeat over the whole garment, no up or down | [Precious](https://precious.jp/articles/-/64113) [magazine], [Komon](https://ja.wikipedia.org/wiki/小紋) [Wikipedia] |
| Tobi-gara 飛び柄 | Komon with open space between the motifs | [search extract], [Kininaru](https://terukosan.com/?p=10001) [blog] |
| Katasuso 肩裾 | Bold pattern at shoulders and hem, middle of the body bare (late Muromachi to Momoyama) | [Kosode](https://ja.wikipedia.org/wiki/小袖) [Wikipedia] |
| Katami-gawari 片身替 | Left and right halves in different cloth, Kamakura to early Edo. It began perhaps as reuse, then became high fashion. The idea also shaped Oribe pottery and Kōdai-ji lacquer | [JAANUS](https://projects.mcah.columbia.edu/jaanus/node/3292) |
| Dan-gawari 段替 | The same idea in horizontal bands or a chequer | [JAANUS](https://projects.mcah.columbia.edu/jaanus/node/3292) |

**Measured or stated proportions**

- **Kanbun robe.** Satō calls it a "seven-three composition" (七三構成). Of 200 designs in the first pattern book, *On-hiinagata* 御ひいながた (1667), 181 are of this type, 3 are banded and 16 scattered — [Satō, p. 164](https://bunka.repo.nii.ac.jp/record/254/files/001031111_15.pdf). Satō does not say how the 7 and the 3 are measured.
- **Hem height.** Patterns were named by their height above the hem: eight-sun, seven-sun, five-sun, three-sun. Satō converts 5 sun to 15.2 cm and 7 sun to 21.2 cm — [Satō, p. 172](https://bunka.repo.nii.ac.jp/record/254/files/001031111_15.pdf)
- **Shape of the hem band.** The late Edo *Morisada mankō* says a hem pattern is high at both front edges (*tsuma* 褄) and low elsewhere — [Satō, p. 172](https://bunka.repo.nii.ac.jp/record/254/files/001031111_15.pdf)
- **7 : 5 : 3.** On tomesode the overlap panel is highest, and the front and back panels step down at about 7:5:3 — [Tomesode](https://ja.wikipedia.org/wiki/留袖) [Wikipedia, no reference given there]
- **Obi.** A fukuro obi is about 31 cm wide and over 4.17 m long. *Zentsū* 全通 is patterned all along. *Rokutsū* 六通 is patterned on about 60 %, and the turn that is hidden in wearing stays plain. *O-taiko-gara* お太鼓柄 has pictures only where the back knot and the front will show — [Fukuro obi](https://ja.wikipedia.org/wiki/袋帯) [Wikipedia]
- **Height shows age.** A wedding adviser recommends much empty ground (*ji-aki* 地空き) or a low picture for a grandmother, and a high picture for a young sister — [All About](https://allabout.co.jp/gm/gc/221052/) [magazine]

### Inferences
- Compared with surviving robes of 149.5 to 162.5 cm ([Bunka Online](https://online.bunka.go.jp/db/heritages/detail/541167/3), [V&A](https://collections.vam.ac.uk/item/O126745)), a hem of 3, 5, 7 or 8 sun covers about 6, 10, 14 or 16 % of the length.
- Share left empty, **estimated by eye** from Satō's diagrams and the definitions, not published figures:

| Layout | Empty, about |
|---|---|
| Late Edo hem pattern | 85 to 95 % |
| Modern kurotomesode | 70 to 80 % |
| Waist-high (腰高) | 50 % |
| Kanbun | 55 to 70 % |
| Katasuso | 50 to 60 % |
| Hōmongi | 50 to 75 % |
| Full repeat | no large empty area |

### Gaps
- No published percentages of empty area for any modern type.
- No good definition found for *ippō-zuke* 一方付け, *akebono* 曙 and *susogo* 裾濃 as layout terms. From general knowledge: all motifs pointing one way along the bolt; dawn shading that fades into a pale zone; darker toward the hem. Satō does list akebono dyeing among the colour effects liked from about 1700 (p. 169).

## 2. How does a picture grow, cross seams and hide?

### Takeaway
The focus slid from the shoulder to the waist to the hem between 1660 and 1800, then went inside the lining. The widening obi and the laws against luxury both pushed it. Kanbun robes are strongly asymmetric, but late Edo hem patterns settled into a near-symmetrical form.

### Cited Findings

| Period | Layout | Source |
|---|---|---|
| Before 1657 | Scattered over all, gold leaf, hardly any ground left (*ji-nashi* 地無し) | [Satō, pp. 163, 176](https://bunka.repo.nii.ac.jp/record/254/files/001031111_15.pdf); [Motoji](https://motoji.co.jp/blogs/information/trends-in-time-en) [kimono house] |
| Kanbun, 1661-73 | One large arc on one side, other side empty. Most have the weight at the shoulder, a few at the hem climbing one side | [Satō, p. 165](https://bunka.repo.nii.ac.jp/record/254/files/001031111_15.pdf) |
| 1684-1703 | The two forms join, then split into a back part and a waist part; the back can hold a picture, written characters, a fancy crest or nothing. Short fashion for 2 to 4 bands | [Satō, pp. 165-168, 176-177](https://bunka.repo.nii.ac.jp/record/254/files/001031111_15.pdf) |
| Kyōhō, 1716-35 | Quiet waist-high pattern (*koshidaka* 腰高); back plain or with small crests | [Satō, p. 169](https://bunka.repo.nii.ac.jp/record/254/files/001031111_15.pdf) |
| From the 1750s | Hem and *tsuma* patterns | [Satō, pp. 172-173](https://bunka.repo.nii.ac.jp/record/254/files/001031111_15.pdf) |
| 1750s onward | Pattern in the lining (*ura-moyō* 裏模様) | [Satō, p. 173](https://bunka.repo.nii.ac.jp/record/254/files/001031111_15.pdf) |

- **Why it fell:** the obi grew from about 7.6 cm (1620s-40s) to 30-34 cm (1730s-40s) and cut the robe in two; thrift laws; finer dyeing — [Satō, p. 169](https://bunka.repo.nii.ac.jp/record/254/files/001031111_15.pdf). Nakajima 中島清子 adds imitation of the courtesans' *Shimabara* style — [Nakajima 1967, p. 64](https://ir.library.osaka-u.ac.jp/repo/ouka/all/52509/jjsd06_060.pdf)
- **Three heights along the front edge:** *tsuma-shita* 褄下 stays below the collar tip, *Edo-zuma* 江戸褄 reaches it, *Shimabara-zuma* 島原褄 climbs to the chest. In Satō's diagrams the upper limit is always a hollow curve, high at the edge and sagging toward the back — [Satō, pp. 170, 173](https://bunka.repo.nii.ac.jp/record/254/files/001031111_15.pdf)
- **Symmetry.** Nakajima says the hem pattern became fixed in a left-right matching form and lost freshness as technique became fussier — [Nakajima 1967, p. 64](https://ir.library.osaka-u.ac.jp/repo/ouka/all/52509/jjsd06_060.pdf). For tomesode, the older form is symmetrical; the slanting one, from the upper overlap down to the lower front, spread in the Shōwa period — [Tomesode](https://ja.wikipedia.org/wiki/留袖) [Wikipedia]
- **Empty ground as quality.** In the order books of the Kariganeya 雁金屋 (the shop of Ogata Kōrin's family), Satō finds dignity in how empty space balances the pattern — [Satō, p. 164](https://bunka.repo.nii.ac.jp/record/254/files/001031111_15.pdf)

**Kanbun examples, Tokyo National Museum**
- Red figured silk: snow-laden bamboo grass in an arc from left sleeve to right hem, all in *kanoko* dots — [Bunka Online 457163](https://online.bunka.go.jp/heritages/detail/457163)
- Yellow figured silk: a wide space kept at the waist on one side, a red and indigo arc, flower roundels — [Bunka Online 462500](https://online.bunka.go.jp/heritages/detail/462500)
- White figured silk: one huge chrysanthemum over the shoulder, petals alternating between embroidery and kanoko — [Bunka Online 480321](https://online.bunka.go.jp/heritages/detail/480321)
- The open left waist survived into early yūzen, with motifs that continue from back to front — [Bunka Online 541167](https://online.bunka.go.jp/db/heritages/detail/541167/3)

**Sources disagree on the direction of the arc.** TNM: left sleeve to right hem (above). JAANUS: from the shoulder down the right side — [JAANUS](https://projects.mcah.columbia.edu/jaanus/node/2857). Google Arts: right shoulder to the left part of the hem — [Google Arts](https://artsandculture.google.com/story/WAWhEJpH5AlAKA). Satō's drawings and most texts agree on the result: weight on the right, empty left side, seen from behind.

**Hidden luxury**
- The hidden pattern sits at collar edge, hem and cuffs, that is where movement shows it for a moment. One robe has it in the middle of the back, seen by nobody — [Satō, p. 174](https://bunka.repo.nii.ac.jp/record/254/files/001031111_15.pdf)
- Outside and inside relate in three ways: plain outside with patterned lining; two different but related pictures (rice field outside, sparrows inside); one picture running over the hem to the inside — [Satō, p. 175](https://bunka.repo.nii.ac.jp/record/254/files/001031111_15.pdf)

**Pattern books and Kōrin patterns**
- Over 120 *hinagata-bon* 雛形本 are known — [Kyoto National Museum](https://www.kyohaku.go.jp/jp/learn/home/dictio/senshoku/71edo/). Usually one robe per page, seen from the back, with notes on ground colour and technique — [Google Arts, Kyoto](https://artsandculture.google.com/story/OwXxeSDqD6O5Lw)
- The book *Kyō no mizu* (1705) sorts designs by layout: whole surface, waist down, then separate themes above and below — [Google Arts, Kyoto](https://artsandculture.google.com/story/OwXxeSDqD6O5Lw)
- *Kōrin moyō* 光琳模様 were the main fashion about 1716-35, mostly after his death — [Kyoto National Museum](https://www.kyohaku.go.jp/jp/learn/home/dictio/senshoku/71edo/). Plants and birds are made round; a plum blossom is five petals drawn as one outline, simpler than Kōrin's own work — [National Diet Library](https://www.ndl.go.jp/kaleido/entry/20/1.html)

### Inferences
- "Never symmetrical" is too strong. A near-mirrored low band is authentic late Edo; Kanbun and modern hem pictures are not mirrored.
- Pattern books used a flat outline plus a ground-colour note plus a technique note. A skin definition in code (ground, placement mask, motif, technique) has the same structure.

### Gaps
- *Ura-masari* 裏勝り and *iki* 粋 as words: no museum text found. The practice is documented above.

## 3. Ground and figure

### Takeaway
A plain ground is usually not dead flat: a woven pattern of the same colour can lie under the picture, so that the surface is quiet from afar and rich up close.

### Cited Findings
- Two levels: a white silk with a small woven key fret, orchids and plum, and over it large blue hexagons with flowers, 1780-1820 — [V&A O126745](https://collections.vam.ac.uk/item/O126745)
- Black crêpe *furisode* 1910-30: gold-painted cloud shapes reserved by stitch-resist, bamboo and plum over them, red lining, five crests — [V&A O126743](https://collections.vam.ac.uk/item/O126743)
- *Shiro-agari* 白上り, the picture left in white on a dark ground such as navy, was a Kyoto fashion of the later 18th century, part of a quieter Edo taste — [Kyoto National Museum](https://www.kyohaku.go.jp/jp/learn/home/dictio/senshoku/71edo/)
- In Keichō robes the ground itself is cut into cloud and mountain shapes and becomes part of the pattern — [Motoji](https://motoji.co.jp/blogs/information/trends-in-time-en) [kimono house]
- A robe with eight views of Lake Biwa uses shading: pale blue hem as the lake, purple clouds fading into the shoulders — [Nakajima 1967, p. 63](https://ir.library.osaka-u.ac.jp/repo/ouka/all/52509/jjsd06_060.pdf)

### Inferences
- Wood grain already does the work of a *jimon* 地紋. A lacquer skin has none, so a tone-on-tone pattern that shows only in the gloss would fit there.

### Gaps
- Nothing checked on how gold outlining is chosen.

## 4. Seasons

### Takeaway
A realistic plant with branches and leaves is bound to its season and shown slightly early. A stylised, enclosed or mixed-season plant can be used all year. Writers disagree on details, and the fixed dates are partly a Meiji product.

### Cited Findings
- Realistic flowers with stems follow the season; flowers turned into a pattern do not. Wear about half a month ahead, with cherry from the bud stage — [Waraku](https://intojapanwaraku.com/rock/art-rock/149695/) [magazine]
- **Disagreement on cherry.** One consultant: stop at full bloom, because no pattern equals the real flower — [Tōyō Keizai](https://toyokeizai.net/articles/-/625480?display=b). Another: buds before, full flowers until full bloom, loose petals during it; dense, oversized or hardly recognisable cherry works all year, a habit credited to the writer Uno Chiyo — [All About](https://allabout.co.jp/gm/gc/377901/)
- **Mixed seasons are old practice** when stylised: a 17th-century robe sets bush clover, iris, wisteria, pine and hollyhock side by side in roundels — [Bunka Online 462500](https://online.bunka.go.jp/heritages/detail/462500)
- Clothing dates in the Edo period (old calendar): lined from the 1st of the 4th month, unlined hemp from the 5th of the 5th, lined again from the 1st of the 9th, padded from the 9th of the 9th. The 1 June / 1 October change comes from Meiji uniforms after the calendar reform of 1873 — [Koromogae](https://ja.wikipedia.org/wiki/衣替え) [Wikipedia]
- Today: lined October to May, summer cloth June to September, but more people wear unlined in hot May or October — [Tōyō Keizai, p. 2](https://toyokeizai.net/articles/-/625480?page=2)

### Inferences
- A skin stays on all year, so either stylise (Kōrin plum, roundels) or name the season and accept it as a seasonal skin.

### Gaps
- No source compares strictness today with a century ago directly.

## 5. Formality, and what koto players wear

### Takeaway
The ladder is clear. For koto stage dress I found almost nothing written: one local association says that groups like to match. No source links the dress to the instrument or the piece.

### Cited Findings
- One magazine order, high to low: kurotomesode, irotomesode, hōmongi, iromuji, tsukesage, komon — [Precious](https://precious.jp/articles/-/64113) [magazine]. Orders vary: another source puts hōmongi directly after the tomesode and treats iromuji as equal once it has a crest — [Hōmongi](https://ja.wikipedia.org/wiki/訪問着), [Iromuji](https://ja.wikipedia.org/wiki/色無地) [Wikipedia]
- Crests: five = back, two back sleeves, two chest; three = back and sleeves; one = back — [Precious](https://precious.jp/articles/-/64113) [magazine]. A crest fits a frame of about 2 cm — [Tōyō Keizai, p. 2](https://toyokeizai.net/articles/-/625480?page=2)
- Lucky and court patterns (*kisshō* 吉祥, *yūsoku* 有職) suit formal wear — [All About](https://allabout.co.jp/gm/gc/221052/) [magazine]. Obi rich in gold and silver thread are formal; with little or none they are for casual dress — [Fukuro obi](https://ja.wikipedia.org/wiki/袋帯) [Wikipedia]
- Finer is higher: on samurai *kamishimo*, the higher the rank, the smaller the pattern — [Edo-komon](https://ja.wikipedia.org/wiki/江戸小紋) [Wikipedia]
- **Koto players.** A Takatsuki city magazine quotes the local traditional-music association: at concerts a group may match its kimono, or a player may wear a favourite one. Its photographs show one group in matching black shirts and red ties, and others in pale kimono — [Takatsuki DAYS, May 2025](https://www.city.takatsuki.osaka.jp/uploaded/attachment/52393.pdf)
- Musical instruments, koto included, were themselves kimono motifs that hinted at the wearer's taste — [Tokyo Art Beat](https://www.tokyoartbeat.com/articles/-/kosode)

### Inferences
- Formal koto skin = dark plain ground, one low picture, gold used sparingly, lucky motif. Everyday skin = small repeat or bare wood.

### Gaps
- Seven searches (Japanese and English) gave no dress rule for Yamada or Ikuta recitals, no iromuji / hōmongi / kurotomesode custom, and no interview on matching dress to instrument or piece. Do not claim any.

## 6. Technique signatures that code can imitate

### Takeaway
Each technique is recognised by its edge: thin white line (yūzen), ring of dots (kanoko), soft frayed edge (kasuri), crisp stencil with inner shading (bingata).

### Cited Findings and code hints
The last column is **inference** throughout.

| Technique | Documented look | Recipe for code |
|---|---|---|
| Yūzen 友禅, *itome-nori* 糸目糊 | Paste line keeps colours apart and leaves a fine white line — [Kaga, Kougei Japan](https://kogeijapan.com/locale/ja_JP/kagayuzen/), [NGV](https://www.ngv.vic.gov.au/essay/the-art-of-imitation/) | Fill first, then stroke every inner contour in near-white, 1 to 1.5 px, slightly uneven |
| Kyō-yūzen 京友禅 | Bright, many colours, gold leaf and embroidery added — [Kougei Japan](https://kogeijapan.com/locale/ja_JP/kyoyuzen/) | As above plus a few gold contours and flakes |
| Kaga-yūzen 加賀友禅 | Five colours: indigo, dark red, ochre, grass green, old purple. Shading dark outside, light inside. Insect-eaten leaves (*mushikui* 虫喰い) — [Kougei Japan](https://kogeijapan.com/locale/ja_JP/kagayuzen/). Little gold or silver — [MLIT](https://www.mlit.go.jp/tagengo-db/R4-00052.html) | Gradient from dark rim to pale centre; small irregular holes with a brown rim; no gold |
| Kanoko 鹿の子 | Tied dot by dot, undyed spots, relief — [Kougei Japan](https://kogeijapan.com/locale/ja_JP/kyokanokoshibori/). Very small even grains are *keshi-kanoko* 芥子鹿の子 — [Bunka Online 462500](https://online.bunka.go.jp/heritages/detail/462500) | Diagonal grid of small pale rounded squares with a coloured centre, sizes varied about 15 % |
| Suri-hitta 摺匹田 | Stencilled imitation: small regular squares with a centre dot, flatter. Kanoko was banned as too costly in 1683 — [NGV](https://www.ngv.vic.gov.au/essay/the-art-of-imitation/) | Same grid without variation |
| Tsujigahana 辻が花 | Stitched tie-dye with ink drawing, metal leaf, embroidery; gone by the early 17th century — [JAANUS](https://projects.mcah.columbia.edu/jaanus/node/558) | Soft-edged blot of colour, thin dark ink line inside, pale halo |
| Kasuri 絣 | Outline frays, from dye creeping in the yarn and shrinkage in weaving — [Bunka Online 665809](https://online.bunka.go.jp/heritages/detail/665809) | Cut the motif into thin strips along the thread, shift each by a random 1 to 2 px |
| Ise katagami 伊勢型紙 | Four cuts: *kiri* dots, up to about 100 per cm²; *dōgu* repeated punch shapes; *tsuki* lines with a slight tremble; *shima* even stripes, up to 11 per cm — [Kougei Japan](https://kogeijapan.com/locale/ja_JP/isekatagami/) | Dots, stamps, jittered lines, exact stripes |
| Edo-komon | Over 1,000 holes in a 3 cm square — [Kougei Japan](https://kogeijapan.com/locale/ja_JP/tokyosomekomon/) | See below |
| Bingata 紅型 | Strong pigments, light colours first, then darker shading rubbed outward from the motif's centre (*kumadori* 隈取り) — [Kougei Japan](https://kogeijapan.com/locale/ja_JP/ryukyubingata/). Red, yellow, blue, green; ground dyed last — [Kyoto National Museum](https://www.kyohaku.go.jp/jp/learn/home/dictio/senshoku/ryui/) | Flat bright fill, dark core fading out, hard stencil edge |
| Nishijin 西陣 | A family of weaves (tapestry *tsuzure*, brocade *nishiki*, damask *donsu*, gold *kinran*), often with gold and silver thread — [Kougei Japan](https://kogeijapan.com/locale/ja_JP/nishijinori/) | Stepped edges on a thread grid; gold in flat horizontal floats |

### Inferences
- At 1,100 points for 182 cm the koto shows about 6 points per cm. True Edo-komon (about 1 mm pitch) cannot be seen; it becomes a flat tone. Enlarge it 4 to 5 times, or show it only in close-up.

### Gaps
- Not checked: sashiko, rōketsu (wax crackle), suminagashi, the visual difference between tsuzure and kinran.

## 7. Obi and accessories

### Takeaway
One part leads and the others stay quiet. The cord picks up a colour that already exists in the kimono, or adds one accent.

### Cited Findings
- Busy kimono: near-plain obi. Showy obi: near-plain kimono — [Waraku](https://intojapanwaraku.com/rock/art-rock/149695/) [magazine]
- The classic method is to take the colour of the cord (*obi-jime* 帯締め) from a colour within the kimono. An accent (*sashi-iro* 差し色) on a pale obi tightens the whole — [Precious](https://precious.jp/articles/-/37726), stylist 犬走比佐乃 [magazine]
- Pale kimono with a dark obi looks crisp; pale with pale looks gentle; a darker cord of the same hue tightens a pale outfit — [Meetsmore](https://meetsmore.com/services/dressing-up/media/15515) [magazine]

### Inferences: our analogy, no source makes it

| Dress | Koto | Consequence |
|---|---|---|
| Kimono | Wood or lacquer body | Largest area, one ground colour |
| Obi | Cloth or picture on the end panel | The one rich area if the body is quiet |
| Obi-jime | Strings | One colour, taken from the picture |
| Obi-age 帯揚げ | Ji | Small pale or contrasting note |

- The analogy is weak for strings and ji: they must stay visible for play, so contrast comes before harmony.

### Gaps
- "Dyed kimono with woven obi" (染めの着物に織りの帯) and a "three colours" limit: well-known sayings, but no source found that I could cite.

## 8. Mistakes to avoid

### Takeaway
The worst errors are signals of death. Others are milder than often said: season mixing and symmetry have historical precedent.

### Cited Findings
- **Left over right.** The wrong side on top is how the dead are dressed. A 2023 poster for a Ginza kimono fair, made with an AI image, was widely criticised for it; the organisers said fashion has no fixed rule — [J-CAST](https://www.j-cast.com/2023/04/20460246.html)
- **Funeral black.** Mourning dress = plain black, five crests, black obi — [Mofuku](https://ja.wikipedia.org/wiki/喪服) [Wikipedia], [YNU](https://kimono-bunka.ynu.ac.jp/kimono_en.html). The kurotomesode has the same black and crests; the hem picture is what makes it festive.
- **White.** White was the usual mourning colour before Meiji; black spread after 1878 — [Wafuku](https://ja.wikipedia.org/wiki/和服), [Mofuku](https://ja.wikipedia.org/wiki/喪服) [Wikipedia]. All-white is also bridal (*shiromuku* 白無垢) — [YNU](https://kimono-bunka.ynu.ac.jp/kimono_en.html)
- **Upside down.** Pictorial garments point up toward the shoulder; only small repeats have no direction — [Komon](https://ja.wikipedia.org/wiki/小紋) [Wikipedia]
- **Cut motifs.** Curators read a motif that stops dead at a seam as a sign that the robe was altered — [Bunka Online 457163](https://online.bunka.go.jp/heritages/detail/457163), [462500](https://online.bunka.go.jp/heritages/detail/462500)

### Inferences
- Bleeding a large motif off the edge is fine (the Kanbun chrysanthemum). Stopping it at an inner line is not.
- Pattern everywhere has precedent in Keichō robes and komon, but as dense ground or small repeat, not as many separate pictures.
- A koto has no overlap, so left-over-right matters only if a figure in kimono is drawn. Best: draw no figures.

### Gaps
- No source found that discusses the geisha or oiran cliché, or lists errors by foreign designers.

## 9. From kimono to koto body: 15 rules

### Takeaway
Use the two empty triangles beside the slanting row of bridges. They happen to match the two Kanbun types: weight at the hem climbing one edge, and weight at the shoulder running down one edge.

### Cited Findings: the kimono side
Each rule below names the section that holds its source. The koto side is **inference** in every row.

| # | Kimono rule (documented) | Koto translation (inference) |
|---|---|---|
| 1 | Formal = one picture, low, rest plain (§1) | One picture at one end; 70 to 85 % of the top bare |
| 2 | Hem is 6 to 16 % of the length (§1) | 11, 18, 25 or 28 cm of the 182 at the tail |
| 3 | Band steps 7:5:3 from the edge (§1) | Reach along the body 43, 31 and 18 cm at near edge, middle and far edge |
| 4 | Upper limit is a hollow curve (§2) | Never end a picture with a straight line across the body |
| 5 | Kanbun 7:3, one side empty (§1, §2) | About 30 % picture, joined in one sweep; 70 % ground, also joined |
| 6 | *Eba*: picture ignores seams (§1) | Let it run over the long edges and down the sides, and continue past the end bridge |
| 7 | *Rokutsū*: hidden part left plain (§1) | Leave the strip under the bridges plain: ji and note effects cover it |
| 8 | Hidden luxury in the lining (§2) | Put the rich pattern on the near side, the underside or sound hole, or let it show only as the light sways |
| 9 | *Jimon* under the picture (§3) | Grain or a gloss-only pattern as ground, contrast very low |
| 10 | Pictures point up when worn (§8) | Up = away from the player, never toward the head. Only the *layout* turns by 90°, not the motif |
| 11 | Realistic = seasonal, stylised = all year (§4) | Default skins: Kōrin or roundel forms. Branches with leaves: seasonal skins |
| 12 | Quiet kimono with rich obi, or the reverse (§7) | Brocade end panel with plain wood; pictorial body with plain end panel |
| 13 | Cord takes a colour from the kimono (§7) | String colour from the palette of the picture, lightened until it reads |
| 14 | Black, crests and no picture = mourning (§8) | Never plain black with white crests and dark fittings. Add picture, gold or warm colour |
| 15 | Two halves, two cloths (*katami-gawari*, §1) | Split the body at one slanting line, for example dark lacquer and bare wood, parallel to the ji row |

### Inferences: where the bridges stand
The brief gives the row as 35 to 130 cm from the right end bridge, so s = 44 to 139. My calculation from the game's code for hirajōshi gives a shorter row, s = 30 to 105. Both are used below.

| Strings | y (cm) | Bridge at s, hirajōshi |
|---|---|---|
| 13, 12, 11, 10 (near) | 2 to 7 | 30, 33, 39, 41 |
| 9, 8, 7, 6, 5 | 9 to 16 | 49, 52, 57, 69, 73 |
| 4, 3, 2, 1 (far) | 18 to 23 | 89, 94, 105, 73 |

Free areas: **A**, the tail triangle, near edge from about s = 50 to 182, far edge from about 140. **B**, the head triangle, full width s = 9 to 28, far edge to about 65.

**Layout 1: "Kurotomesode" koto**
- Ground: black lacquer, no dust.
- Picture in A only: near edge s = 139 to 182, middle 151 to 182, far edge 164 to 182, joined by a hollow curve. About 17 % of the top.
- It wraps over the near edge and runs on past the left end bridge (s = 174) to the tip.
- Motif: pine, crane or waves in colours with thin white lines and a little gold.
- Empty: s = 9 to 139, all under the ji and the plucking hand. Ji pale, strings cream or gold.
- Crest: at most one, about 2 cm (12 points), on the head panel. Five crests have no natural places here.
- Within today's limits: black coat, and the head picture drawn as a small hem, rising from the player's side to 7:5:3 steps, upper 60 % left black.

**Layout 2: "Kanbun" koto, weight at the hem**
- Ground: one strong colour or pale wood.
- Full width s = 150 to 182, then a sweep along the near edge that narrows to nothing at about s = 55. About a third of the top.
- One or two very large motifs (12 to 20 cm) bleeding off the edges, filled with kanoko dots.
- Empty: the whole far side from s = 9 to 140, with the ji row in it.

**Layout 3: "Kanbun" koto, weight at the shoulder**
- Full width s = 0 to 28, then along the far edge, narrowing to nothing at about s = 70. About 23 % of the top.
- Empty: everything left of that. It is closest to what the game can show, since the picture grows out of the existing head panel.

**Layout 4: "Katasuso" koto**
- Head s = 0 to 28 and tail s = 145 to 182 patterned, centre bare, limits cloud-shaped. It also agrees with the old habit of decorating both koto ends (see `construction_and_craft.md`, section 3).

**Layout 5: "Iromuji" or "Edo-komon" koto**
- One colour, with an enlarged tiny dot pattern at very low contrast, and an end panel in gold brocade. The cheapest to build: all parts exist except the dots.

### Gaps
- No source was found that moves kimono layout to a koto body, so all positions are proposals to test on screen.
- Real bridge rows move with the tuning. Check layouts against the lowest tuning in the game before fixing the limits of A and B.
