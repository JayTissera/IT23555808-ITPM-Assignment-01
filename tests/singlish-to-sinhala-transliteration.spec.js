// @ts-check
import { test, expect } from '@playwright/test';

// ============================================
// 1. POSITIVE FUNCTIONAL SCENARIOS (24 Tests)
// ============================================

// Pos_Fun_0001
test('Simple Greeting', async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/');
    const input = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
    await input.fill('Obata suBha dhavasak veevaa!');
    await input.press('Space');
    const output = page.locator('div.bg-slate-50').first();
    await expect(output).toContainText('ඔබට සුභ දවසක් වේවා!');
});

// Pos_Fun_0002
test('Interrogative Question', async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/');
    const input = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
    await input.fill('Oyage vayasa kiiyadha?');
    await input.press('Space');
    const output = page.locator('div.bg-slate-50').first();
    await expect(output).toContainText('ඔයගෙ වයස කීයද?');
});

// Pos_Fun_0003
test('Imperative Command', async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/');
    const input = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
    await input.fill('karuNaakaralaa oya dhora vahalaa yanna');
    await input.press('Space');
    const output = page.locator('div.bg-slate-50').first();
    await expect(output).toContainText('කරුණාකරලා ඔය දොර වහලා යන්න');
});

// Pos_Fun_0004
test('Compound Sentence', async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/');
    const input = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
    await input.fill('ovun rasavath kathaabahaka yedhemin sitiya bava nam penee');
    await input.press('Space');
    const output = page.locator('div.bg-slate-50').first();
    await expect(output).toContainText('ඔවුන් රසවත් කතාබහක යෙදෙමින් සිටිය බව නම් පෙනේ');
});

// Pos_Fun_0005
test('Complex Sentence', async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/');
    const input = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
    await input.fill('vaesi vaessoth gaGA galayi.');
    await input.press('Space');
    const output = page.locator('div.bg-slate-50').first();
    await expect(output).toContainText('වැසි වැස්සොත් ගඟ ගලයි.');
});

// Pos_Fun_0006
test('Past Tense', async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/');
    const input = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
    await input.fill('mama iiyee pothak kiyevvaa');
    await input.press('Space');
    const output = page.locator('div.bg-slate-50').first();
    await expect(output).toContainText('මම ඊයේ පොතක් කියෙව්වා');
});

// Pos_Fun_0007
test('Future Tense', async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/');
    const input = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
    await input.fill('heta mama aluth gedhara padhinchiyata yanavaa');
    await input.press('Space');
    const output = page.locator('div.bg-slate-50').first();
    await expect(output).toContainText('හෙට මම අලුත් ගෙදර පදින්චියට යනවා');
});

// Pos_Fun_0008
test('Negation', async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/');
    const input = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
    await input.fill('mata ooka epaa');
    await input.press('Space');
    const output = page.locator('div.bg-slate-50').first();
    await expect(output).toContainText('මට ඕක එපා');
});

// Pos_Fun_0009
test('Pronoun Variation', async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/');
    const input = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
    await input.fill('eyalaa heta vaeda karayi');
    await input.press('Space');
    const output = page.locator('div.bg-slate-50').first();
    await expect(output).toContainText('එයලා හෙට වැඩ කරයි');
});

// Pos_Fun_0010
test('Plural Form', async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/');
    const input = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
    await input.fill('paeen saha paensal');
    await input.press('Space');
    const output = page.locator('div.bg-slate-50').first();
    await expect(output).toContainText('පෑන් සහ පැන්සල්');
});

// Pos_Fun_0011
test('Currency Format', async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/');
    const input = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
    await input.fill('Rs. 5000\n\n\n');
    await input.press('Space');
    const output = page.locator('div.bg-slate-50').first();
    await expect(output).toContainText('Rs. 5000');
});

// Pos_Fun_0012
test('Time Format', async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/');
    const input = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
    await input.fill('dhaen velaava udhaeesana 10:55');
    await input.press('Space');
    const output = page.locator('div.bg-slate-50').first();
    await expect(output).toContainText('දැන් වෙලාව උදෑසන 10:55');
});

// Pos_Fun_0013
test('Date Format', async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/');
    const input = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
    await input.fill('adha 2025/05/20');
    await input.press('Space');
    const output = page.locator('div.bg-slate-50').first();
    await expect(output).toContainText('අද 2025/05/20');
});

// Pos_Fun_0014
test('Units of Measure', async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/');
    const input = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
    await input.fill('mehi bara 7.8kg');
    await input.press('Space');
    const output = page.locator('div.bg-slate-50').first();
    await expect(output).toContainText('මෙහි බර 7.8kg');
});

// Pos_Fun_0015
test('Punctuation (Quotes)', async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/');
    const input = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
    await input.fill('ohu "meeka karanna leesii" kiyaa kivvaa');
    await input.press('Space');
    const output = page.locator('div.bg-slate-50').first();
    await expect(output).toContainText('ඔහු "මේක කරන්න ලේසී" කියා කිව්වා');
});

// Pos_Fun_0016
test('Punctuation (Parens)', async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/');
    const input = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
    await input.fill('ovun (pas dheneku) mema kaNdaayamata ekathu unaa');
    await input.press('Space');
    const output = page.locator('div.bg-slate-50').first();
    await expect(output).toContainText('ඔවුන් (පස් දෙනෙකු) මෙම කණ්ඩායමට එකතු උනා');
});

// Pos_Fun_0017
test('Situational', async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/');
    const input = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
    await input.fill('bus eka parakku unaa');
    await input.press('Space');
    const output = page.locator('div.bg-slate-50').first();
    await expect(output).toContainText('bus එක පරක්කු උනා');
});

// Pos_Fun_0018
test('Physical State', async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/');
    const input = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
    await input.fill('mata badaginii unaa');
    await input.press('Space');
    const output = page.locator('div.bg-slate-50').first();
    await expect(output).toContainText('මට බඩගිනී උනා');
});

// Pos_Fun_0019
test('Paragraph Format', async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/');
    const input = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
    await input.fill('sinidhu piNi biDHu nil valaakuLu maedhin kadaahaelennata patangaththaa. In madha velaavakata pasu shabdha nagamin vaessak vaessaa');
    await input.press('Space');
    const output = page.locator('div.bg-slate-50').first();
    await expect(output).toContainText('සිනිදු පිණි බිඳු නිල් වලාකුළු මැදින් කඩාහැලෙන්නට පටන්ගත්තා. ඉන් මද වෙලාවකට පසු ශබ්ද නගමින් වැස්සක් වැස්සා');
});

// Pos_Fun_0020
test('Present Continuous', async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/');
    const input = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
    await input.fill('aeya giithayak gaayanaa karamin sitii');
    await input.press('Space');
    const output = page.locator('div.bg-slate-50').first();
    await expect(output).toContainText('ඇය ගීතයක් ගායනා කරමින් සිටී');
});

// Pos_Fun_0021
test('Complex Condition', async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/');
    const input = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
    await input.fill('obata meya miladhii gaeniimata avashYAnam mema liyakiyavili piraviya yuthuyi');
    await input.press('Space');
    const output = page.locator('div.bg-slate-50').first();
    await expect(output).toContainText('ඔබට මෙය මිලදී ගැනීමට අවශ්‍යනම් මෙම ලියකියවිලි පිරවිය යුතුයි');
});

// Pos_Fun_0022
test('Greeting Response', async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/');
    const input = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
    await input.fill('sthuuthii, api ithaa suvayen sitinnemu');
    await input.press('Space');
    const output = page.locator('div.bg-slate-50').first();
    await expect(output).toContainText('ස්තූතී, අපි ඉතා සුවයෙන් සිටින්නෙමු');
});

// Pos_Fun_0023
test('Common Phrase', async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/');
    const input = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
    await input.fill('jeesu pihitayi!');
    await input.press('Space');
    const output = page.locator('div.bg-slate-50').first();
    await expect(output).toContainText('ජේසු පිහිටයි!');
});

// Pos_Fun_0024
test('Long Paragraph', async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/');
    const input = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
    await input.fill('mema vaakYA harahaa mema parivarthaka web adaviyata dhiirGha vaakYAyak haesiraveemee haekiyaava test kiriimak sidhu karayi');
    await input.press('Space');
    const output = page.locator('div.bg-slate-50').first();
    await expect(output).toContainText('මෙම වාක්‍ය හරහා මෙම පරිවර්තක web අඩවියට දීර්ඝ වාක්‍යයක් හැසිරවේමේ හැකියාව test කිරීමක් සිදු කරයි');
});

// ============================================
// 2. NEGATIVE FUNCTIONAL SCENARIOS (10 Tests)
// ============================================

// Neg_Fun_0001
test('Misspelled Singlish words', async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/');
    const input = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
    await input.fill('lmayi enavva');
    await input.press('Space');
    const output = page.locator('div.bg-slate-50').first();
    // Expected to fail - output should be 'ළමයි එනවා' but gets 'ලමෛ එනවා'
    await expect(output).toContainText('ළමයි එනවා');
});

// Neg_Fun_0002
test('Excessive repeated characters should cause incorrect translation', async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/');
    const input = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
    await input.fill('hriiiiiiiii mama eeka karannm');
    await input.press('Space');
    const output = page.locator('div.bg-slate-50').first();
    // Expected to fail - output should be 'හරි මම එක කරන්නම්'
    await expect(output).toContainText('හරි මම එක කරන්නම්');
});

// Neg_Fun_0003
test('Informal spoken contraction handling', async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/');
    const input = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
    await input.fill('mama ennm');
    await input.press('Space');
    const output = page.locator('div.bg-slate-50').first();
    // Expected to fail - output should be 'මම එන්නම්' but gets 'මම එන්න්ම්'
    await expect(output).toContainText('මම එන්නම්');
});

// Neg_Fun_0004
test('Meaningless sinhala output due to the usage of slang', async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/');
    const input = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
    await input.fill('Ela Ela machan');
    await input.press('Space');
    const output = page.locator('div.bg-slate-50').first();
    // Expected to fail - slang should be handled meaningfully
    // Current output: 'එල එල මචන්'
    await expect(output).not.toContainText('එල එල මචන්');
});

// Neg_Fun_0005
test('Inputs mixed with english abbreviations', async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/');
    const input = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
    await input.fill('oyaage PC ekee RAM kiiyadha?');
    await input.press('Space');
    const output = page.locator('div.bg-slate-50').first();
    // Expected to fail - should translate PC and RAM to Sinhala terms
    // Expected: 'ඔයාගෙ පෞද්ගලික පරිගණකයේ සසම්භාවී ප්‍රවේශ මතකය කීයද?'
    // Actual: 'ඔයාගෙ PC එකේ RAM කීයද?'
    await expect(output).toContainText('ඔයාගෙ පෞද්ගලික පරිගණකයේ සසම්භාවී ප්‍රවේශ මතකය කීයද?');
});

// Neg_Fun_0006
test('Misidentifying sinhala words as english words', async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/');
    const input = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
    await input.fill('mata ema sahathikaya ganna one');
    await input.press('Space');
    const output = page.locator('div.bg-slate-50').first();
    // Expected to fail - 'one' should be translated to 'ඕනෙ'
    // Expected: 'මට එම සහතිකය ගන්න ඕනෙ'
    // Actual: 'මට එම සහතිකය ගන්න one'
    await expect(output).toContainText('මට එම සහතිකය ගන්න ඕනෙ');
});

// Neg_Fun_0007
test('Mixed numbers and text', async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/');
    const input = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
    await input.fill('Lamun 3n dhenek enavaa');
    await input.press('Space');
    const output = page.locator('div.bg-slate-50').first();
    // Expected to fail - '3n' should be translated to 'තුන්දෙනෙක්'
    // Expected: 'ළමුන් තුන්දෙනෙක් එනවා'
    // Actual: 'ළමුන් 3n දෙනෙක් එනවා'
    await expect(output).toContainText('ළමුන් තුන්දෙනෙක් එනවා');
});

// Neg_Fun_0008
test('Inability to translate certain words when the exact singlish form is not given', async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/');
    const input = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
    await input.fill('pitaara mattamata gaga path vunaa');
    await input.press('Space');
    const output = page.locator('div.bg-slate-50').first();
    // Expected to fail - 'gaga' should be identified as 'ගඟ'
    // Expected: 'පිටාර මට්ටමට ගඟ පත් වුනා'
    // Actual: 'පිටාර මට්ටමට gaga පත් වුනා'
    await expect(output).toContainText('පිටාර මට්ටමට ගඟ පත් වුනා');
});

// Neg_Fun_0009
test('Typographical errors', async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/');
    const input = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
    await input.fill('ekata me vade karala inna');
    await input.press('Space');
    const output = page.locator('div.bg-slate-50').first();
    // Expected to fail - typographical errors in input
    // Expected: 'ඒකට මෙ වැඩේ කරලා ඉන්න.'
    // Actual: 'එකට මෙ වඩෙ කරල ඉන්න'
    await expect(output).toContainText('ඒකට මෙ වැඩේ කරලා ඉන්න');
});

// Neg_Fun_0010
test('Joined words without spaces', async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/');
    const input = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
    await input.fill('hetamamamevaedeetayanavaa');
    await input.press('Space');
    const output = page.locator('div.bg-slate-50').first();
    // Expected to fail - should identify spaces between words
    // Expected: 'හෙට මම මෙ වැඩේට යනවා'
    // Actual: 'හෙටමමමෙවැඩේටයනවා'
    await expect(output).toContainText('හෙට මම මෙ වැඩේට යනවා');
});

// ============================================
// 3. UI SCENARIO (1 Test)
// ============================================

// Pos_Fun_0035
test('Real-time Update', async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/');
    const input = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
    const output = page.locator('div.bg-slate-50').first();
    
    // Type text character by character and verify real-time updates
    await input.fill('ee vaedee mama ivara karanna laGAyi');
    
    // Wait for the output to update
    await page.waitForTimeout(500);
    
    // Verify the final output
    await expect(output).toContainText('ඒ වැඩේ මම ඉවර කරන්න ලඟයි');
});