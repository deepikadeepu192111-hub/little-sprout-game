const fs = require('fs');

const alphabets = {
    hi: { langCode: 'hi-IN', chars: "अआइईउऊऋएऐओऔकखगघङचछजझञटठडढणतथदधनपफबभमयरलवशषसह" },
    ta: { langCode: 'ta-IN', chars: "அஆஇஈஉஊஎஏஐஒஓஔகஙசஞடணதநபமயரலவழளறன" },
    te: { langCode: 'te-IN', chars: "అఆఇఈఉఊఋఎఏఐఒఓఔకఖగఘఙచఛజఝఞటఠడఢణతథదధనపఫబభమయరలవశషసహళక్షఱ" },
    bn: { langCode: 'bn-IN', chars: "অআইঈউঊঋএঐওঔকখগঘঙচছজঝঞটঠডঢণতথদধনপফবভমযরলবশষসহড়ঢ়য়" },
    kn: { langCode: 'kn-IN', chars: "ಅಆಇಈಉಊಋಎಏಐಒಓಔಕಖಗಘಙಚಛಜಝಞಟಠಡಢಣತಥದಧನಪಫಬಭಮಯರಲವಶಷಸಹಳ" },
    mr: { langCode: 'mr-IN', chars: "अआइईउऊऋएऐओऔकखगघङचछजझञटठडढणतथदधनपफबभमयरलवशषसहळक्षज्ञ" },
    gu: { langCode: 'gu-IN', chars: "અઆઇઈઉઊઋએઐઓઔકખગઘઙચછજઝઞટઠડઢણતથદધનપફબભમયરલવશષસહળકક્ષજ્ઞ" },
    ml: { langCode: 'ml-IN', chars: "അആഇഈഉഊഋഎഏഐഒഓഔകഖഗഘങചഛജഝഞടഠഡഢണതഥദധനപഫബഭമയരലവശഷസഹളഴറ" }
};

let output = `// Auto-generated full alphabets replacing the old limited arrays\n`;

for (const [lang, data] of Object.entries(alphabets)) {
    const charsArr = data.chars.split('');

    const lessons = charsArr.map((char, i) => {
        const options = new Set();
        options.add(char);
        while (options.size < 4 && options.size < charsArr.length) {
            options.add(charsArr[Math.floor(Math.random() * charsArr.length)]);
        }
        const shuffled = Array.from(options).sort(() => Math.random() - 0.5);
        return {
            letter: char,
            name: '', // Remove english transliteration
            sound: '',
            options: shuffled,
            correct: shuffled.indexOf(char)
        };
    });

    output += `  ${lang}: { speechLang: '${data.langCode}', lessons: ${JSON.stringify(lessons)} },\n`;
}

fs.writeFileSync('generated_lessons.txt', output);
