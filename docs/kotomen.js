// The six practice songs that Yoshiaki Okawa (KOTOMEN) wrote for the video lessons "Teach me, Kotomen!" (April to June 2022), for a route of their own beside our koto school (school.js), #/path/kotomen.
// They are Okawa's, not ours, and protected. The lessons invite everybody to print, pass on, arrange and play them, free of charge and not for money. The game has them on that ground: free, with the composer's name, and with a link to each lesson. If the game ever costs money or earns any, they have to go, or Okawa has to be asked first.
// The notes are typed in from the scores given away with the lessons, one entry for each, in the notation explained in school.js. Without entries the route and its buttons disappear:
//   { id: 'school-name', title, lesson: 3, video, level: 'normal', bpm, bar: 4, strings: [13 pitches], about, one: '7 1,8 1|...' or a list of lines, marks: [[beat, 'mp'], ...] }
// The id begins with school-, like ours: that is how the game knows that a song stands beside the paths, opens nothing there and earns no petals.
// Both versions of each score, staff and string numbers, were read and compared. Where they differ, the one with string numbers counts, as it is the one koto players use; each such place is noted below.
// A press beside the number (オ a whole tone, ヲ a half tone) comes before the pluck: "9<2". Below it, or as a sign of its own: "7>2@.5".
export const SCORES = [
  // The scores give no speed for this one; 80 is our guess.
  { id: 'school-sumire', title: 'Sumire no Kaori', lesson: 3, video: 'wc1WikyJv_A', level: 'normal', bpm: 80, about: 'The scent of violets. The left middle finger plucks the low string together with the thumb.',
    strings: [55, 59, 60, 62, 64, 65, 67, 69, 71, 72, 74, 76, 77],
    one: 'r 3,7 1|10+3 1,r .5,10 .5,10 1,11 1|9+7 3,7 1|8+6 2,9 1,10 1|11+7 2,r 1,7 1|12+3 1.5,10 .5,10 1,10 1|9+7 2,r 1,9 1|10+6 2,11+7 2|10+3 4' },
  { id: 'school-nemophila', title: 'Nemophila', lesson: 4, video: 'CjXu-znQSPQ', level: 'normal', bpm: 90, about: 'Baby blue eyes, a spring flower. All three picks: thumb with the middle finger, then thumb with the index finger.',
    strings: [55, 59, 60, 62, 64, 66, 67, 69, 71, 72, 74, 76, 78],
    one: 'r 1,4 1,7 1,11 1|10+7 3,9 1|9+6 2,8 1,9 1|7+5 4|7+4 1,8 1,9 1,7 1|12+10 3,12 1|13+11 1,12+10 1,11+9 1,10+8 1|9+7+4 4' },
  // Bar 8 ends with a dotted circle; the staff has a rest there.
  { id: 'school-lupinus', title: 'Lupinus no Shiori', lesson: 5, video: 'Tyd89C1-5Hg', level: 'normal', bpm: 80, about: 'A lupin as a bookmark. Pushes before the pluck, after it, and one in its own time.',
    strings: [50, 55, 57, 58, 62, 63, 67, 69, 70, 74, 75, 79, 81],
    one: '7+5+1 1,10 .5,10 .5,10 2|10 1,9<2 .5,11 .5,10 1,r 1|10+7 .5,9 .5,8 .5,7 .5,8 2|10 .5,9<2 .5,8 .5,7 .5,6 2|7+5 1,10 1,10 1,9<2 1|10 .5,9<2 .5,9 .5,8 .5,7 1,7>2@.5 1|5+2 1,6 1,7 1,8 1|10 2,9<2 1,r 1|11 .5,10 .5,9<2 .5,11 .5,10 2|11<1 .5,10 .5,9 .5,7 .5,8>1@.5 1,8 1|5 1.5,7 .5,8 .5,7 .5,6 1|5+4+2 4' },
  { id: 'school-kalmia', title: 'Kalmia o Hanatsu', lesson: 6, video: 'KPme2QoG1yY', level: 'normal', bpm: 60, about: 'Setting the kalmia free: ambition, the moment it turns into action. Everything is plucked softly with the bare fingers.',
    strings: [55, 57, 59, 61, 62, 64, 66, 67, 69, 71, 73, 74, 76],
    one: '~7 .5,~4 .5,~5 .5,~9 2.5|~7 .5,~4 .5,~5 .5,~9 2.5|~7+~3 .5,~4 .5,~5 .5,~9 2.5|~7+~2 .5,~4 .5,~5 .5,~11 1.5,~9 1|~8+~1 .5,~10 .5,~10 2,~8 .5,~10 .5|~9+~7 1.5,~12 .5,~11 1,r .5,~9 .5|~8+~3+~1 1.5,~10 .5,~9+~4+~2 1.5,~13 .5|~12+~5 1,~8 1,~7 2',
    marks: [[0, 'mp'], [24, 'mf']] },
  // Speed: 78 with the string numbers, 65 in the staff version.
  { id: 'school-bluerose', title: 'Blue Rose', lesson: 7, video: 'obF91hwo17g', level: 'normal', bpm: 78, about: 'Blue roses stand for a wish that came true. Tremolo on the upper string while the lower one rings.',
    strings: [62, 59, 61, 62, 64, 66, 67, 69, 71, 73, 74, 76, 78],
    one: ['9+7 1,11 1,12 1,11 1|*10 3,8 1|7 1,9 1,8<1+6 .5,9 .5,10 .5,12 .5|*11 2,8 .5,10 .5,8 .5,6 .5|9+7 1,11 1,12 1,11 1|10+8 1,r .5,*13 1.5,8 1|13 1,7 1,12+8 1.5,11 .5|*11 4',
      'r 4|8 1,r 3|r 4|9 1,r 3|r 4|r 4|r 4|1 1,r 3'],
    marks: [[0, 'mp'], [16, 'mf']] },
  // Bars 9 and 10: with string numbers the tremolo goes on while the left hand plucks below it; the staff version ends it there.
  { id: 'school-suzuran', title: 'Suzuran no Sasayaki', lesson: 8, video: '1cEmpwb6Bls', level: 'full', bpm: 65, about: 'The whisper of the lily of the valley, whose flowers promise that happiness returns. Tremolo on two strings at once, louder and softer.',
    strings: [58, 60, 61, 63, 65, 66, 68, 70, 72, 73, 75, 77, 78],
    one: ['*7 2,*12 2|*11 2,*13 2|*12 1,*10 1,*9 2|*10 1,*9 1,*7 1,*5 1|8+6 1,10 1,9+7<1 1,11 1|*10+8 2,7 1,5 1|*12 1,*11 1,*12 1,*13 1|*12 2,9 1,7 1|*8+6 2,*9+7 2|*10 4',
      'r 4|r 4|6 1,r 3|7 1,r 3|r 4|r 4|8+6 1,r 3|7+5 1,r 3|r 3,4 1|5+3 1,6 1,5 2'],
    marks: [[0, 'mp', true], [8, 'mf'], [16, 'mp', true], [20, 'mf', true], [22, 'mp'], [32, 'mp', true], [36, 'mf', true], [40, 'p']] },
];
