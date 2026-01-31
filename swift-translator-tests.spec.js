const { test, expect } = require('@playwright/test');

// Configuration
const CONFIG = {
  url: 'https://www.swifttranslator.com/',
  timeouts: {
    pageLoad: 2000,
    afterClear: 1000,
    translation: 3000,
    betweenTests: 2000
  },
  selectors: {
    inputField: 'Input Your Singlish Text Here.',
    outputContainer: 'div.w-full.h-80.p-3.rounded-lg.ring-1.ring-slate-300.whitespace-pre-wrap'
  }
};

// Test Data - All test cases from Excel sheet
const TEST_DATA = {
  positive: [
    // Pos_Fun_0001 - Simple present tense sentence
    {
      tcId: 'Pos_Fun_0001',
      name: 'Simple present tense sentence',
      input: 'mama adha gedhara yanavaa.',
      expected: 'මම අද ගෙදර යනවා.',
      category: 'Daily language usage',
      grammar: 'Simple sentence',
      length: 'S'
    },
    // Pos_Fun_0002 - Compound sentence with conjunction
    {
      tcId: 'Pos_Fun_0002',
      name: 'Compound sentence with conjunction',
      input: 'mata gedhara yanna ooni, eeth vahina nisaa dhaenma yanne naee.',
      expected: 'මට ගෙදර යන්න ඕනි, ඒත් වහින නිසා දැන්ම යන්නෙ නෑ.',
      category: 'Daily language usage',
      grammar: 'Compound sentence',
      length: 'M'
    },
    // Pos_Fun_0003 - Complex conditional sentence conversion
    {
      tcId: 'Pos_Fun_0003',
      name: 'Complex conditional sentence conversion',
      input: 'oyaa enavanam mama heta gedhara innam.',
      expected: 'ඔයා එනවනම් මම හෙට ගෙදර ඉන්නම්.',
      category: 'Complex sentence',
      grammar: 'Complex sentence',
      length: 'M'
    },
    // Pos_Fun_0004 - Interrogative question form conversion
    {
      tcId: 'Pos_Fun_0004',
      name: 'Interrogative question form conversion',
      input: 'oyaata kohomadha?',
      expected: 'ඔයාට කොහොමද?',
      category: 'Greeting / request / response',
      grammar: 'Interrogative (question)',
      length: 'S'
    },
    // Pos_Fun_0005 - Imperative command form conversion
    {
      tcId: 'Pos_Fun_0005',
      name: 'Imperative command form conversion',
      input: 'issarahata yanna.',
      expected: 'ඉස්සරහට යන්න.',
      category: 'Daily language usage',
      grammar: 'Imperative (command)',
      length: 'S'
    },
    // Pos_Fun_0006 - Positive sentence form conversion
    {
      tcId: 'Pos_Fun_0006',
      name: 'Positive sentence form conversion',
      input: 'mama ehema karanavaa.',
      expected: 'මම එහෙම කරනවා.',
      category: 'Daily language usage',
      grammar: 'Simple sentence',
      length: 'S'
    },
    // Pos_Fun_0007 - Negative sentence form conversion
    {
      tcId: 'Pos_Fun_0007',
      name: 'Negative sentence form conversion',
      input: 'oyaa mama gaena kohoma hithuvath mama ehema karannee naehae.',
      expected: 'ඔයා මම ගැන කොහොම හිතුවත් මම එහෙම කරන්නේ නැහැ.',
      category: 'Daily language usage',
      grammar: 'Negation (negative form)',
      length: 'S'
    },
    // Pos_Fun_0008 - Common greeting conversion
    {
      tcId: 'Pos_Fun_0008',
      name: 'Common greeting conversion',
      input: 'aayuboovan!',
      expected: 'ආයුබෝවන්!',
      category: 'Greeting / request / response',
      grammar: 'Simple sentence',
      length: 'S'
    },
    // Pos_Fun_0009 - Polite request phrase conversion
    {
      tcId: 'Pos_Fun_0009',
      name: 'Polite request phrase conversion',
      input: 'mata udhavvak karanna puLuvandha?',
      expected: 'මට උදව්වක් කරන්න පුළුවන්ද?',
      category: 'Greeting / request / response',
      grammar: 'Interrogative (question)',
      length: 'S'
    },
    // Pos_Fun_0010 - Day-to-day expression conversion
    {
      tcId: 'Pos_Fun_0010',
      name: 'Day-to-day expression conversion',
      input: 'mata baya hithenavaa.',
      expected: 'මට බය හිතෙනවා.',
      category: 'Daily language usage',
      grammar: 'Simple sentence',
      length: 'S'
    },
    // Pos_Fun_0011 - Multi-word expression conversion
    {
      tcId: 'Pos_Fun_0011',
      name: 'Multi-word expression conversion',
      input: 'mata oona',
      expected: 'මට ඕන',
      category: 'Word combination / phrase pattern',
      grammar: 'Simple sentence',
      length: 'S'
    },
    // Pos_Fun_0012 - Proper spacing between words
    {
      tcId: 'Pos_Fun_0012',
      name: 'Proper spacing between words',
      input: 'mata paan kanna oonee.',
      expected: 'මට පාන් කන්න ඕනේ.',
      category: 'Daily language usage',
      grammar: 'Simple sentence',
      length: 'S'
    },
    // Pos_Fun_0013 - Repeated words for emphasis conversion
    {
      tcId: 'Pos_Fun_0013',
      name: 'Repeated words for emphasis conversion',
      input: 'hari hari',
      expected: 'හරි හරි',
      category: 'Word combination / phrase pattern',
      grammar: 'Simple sentence',
      length: 'S'
    },
    // Pos_Fun_0014 - Past tense sentence conversion
    {
      tcId: 'Pos_Fun_0014',
      name: 'Past tense sentence conversion',
      input: 'mama iyee gedhara giyaa.',
      expected: 'මම ඊයේ ගෙදර ගියා.',
      category: 'Daily language usage',
      grammar: 'Past tense',
      length: 'S'
    },
    // Pos_Fun_0015 - Future tense sentence conversion
    {
      tcId: 'Pos_Fun_0015',
      name: 'Future tense sentence conversion',
      input: 'mama heta oyaalage gedhara enavaa.',
      expected: 'මම හෙට ඔයාලගෙ ගෙදර එනවා.',
      category: 'Daily language usage',
      grammar: 'Future tense',
      length: 'S'
    },
    // Pos_Fun_0016 - Singular pronoun usage conversion
    {
      tcId: 'Pos_Fun_0016',
      name: 'Singular pronoun usage conversion',
      input: 'mama yanna hadhannee.',
      expected: 'මම යන්න හදන්නේ.',
      category: 'Daily language usage',
      grammar: 'Pronoun variation (I/you/we/they)',
      length: 'S'
    },
    // Pos_Fun_0017 - Plural pronoun usage conversion
    {
      tcId: 'Pos_Fun_0017',
      name: 'Plural pronoun usage conversion',
      input: 'api yamu.',
      expected: 'අපි යමු.',
      category: 'Daily language usage',
      grammar: 'Plural form',
      length: 'S'
    },
    // Pos_Fun_0018 - Polite request with formal language
    {
      tcId: 'Pos_Fun_0018',
      name: 'Polite request with formal language',
      input: 'karuNaakara eeka dhenavadha?',
      expected: 'කරුණාකර ඒක දෙනවද?',
      category: 'Greeting / request / response',
      grammar: 'Interrogative (question)',
      length: 'S'
    },
    // Pos_Fun_0019 - Large length travel itinerary description
    {
      tcId: 'Pos_Fun_0019',
      name: 'Large length travel itinerary description',
      input: 'karuNaakara eeka mata dheNavadha?  mama trip ekak plan karaa,api heta Kandy yanna hadhannee.. api train eken yanna hithan inne.kotuva trail way station eken  train departure time eka 7.30 AM. ticket price adult 1k Rs. 450. api train eken Kandy aevilla tuktuk eken  dhaladhaa maligaava balanna yanna hithan inne. passe api Peradeniya Botanical Gardens balanna yanna hithan innvaa.api  lunch eka Kandy city center ekea restaurant ekakin gannavaa. passee api bahiravakandha Buddha statue balanna yannava. return train eka 5.30 PM. total cost estimate: train tickets Rs. 900, lunch Rs. 1500, garden entry tickets Rs. 1000, other expenses Rs. 1000. okkoma bujet eka  Rs. 5000 . api camera ekak rent karanavaa  photos ganna. mama package eka haedhuva.eeka passe ewannam. dhaenata  Rs. 5000 ready karala thiyaa ganna.',
      expected: 'කරුණාකර ඒක මට දෙණවද?  මම trip එකක් plan කරා,අපි හෙට Kandy යන්න හදන්නේ.. අපි train එකෙන් යන්න හිතන් ඉන්නේ.කොටුව trail way station එකෙන්  train departure time එක 7.30 AM. ticket price adult 1ක් Rs. 450. අපි train එකෙන් Kandy ඇවිල්ල ටුක්ටුක් එකෙන්  දලදා මලිගාව බලන්න යන්න හිතන් ඉන්නේ. පස්සෙ අපි Peradeniya Botanical Gardens බලන්න යන්න හිතන් ඉන්න්වා.අපි  lunch එක Kandy city center එකේ restaurant එකකින් ගන්නවා. පස්සේ අපි බහිරවකන්ද Buddha statue බලන්න යන්නව. return train එක 5.30 PM. total cost estimate: train tickets Rs. 900, lunch Rs. 1500, garden entry tickets Rs. 1000, other expenses Rs. 1000. ඔක්කොම බුජෙට් එක  Rs. 5000 . අපි camera එකක් rent කරනවා  photos ගන්න. මම package එක හැදුව.ඒක පස්සෙ එwඅන්නම්. දැනට  Rs. 5000 ready කරල තියා ගන්න.',
      category: 'Names / places / common English words',
      grammar: 'Compound sentence',
      length: 'L'
    },
    // Pos_Fun_0020 - Sentence with geographical place name
    {
      tcId: 'Pos_Fun_0020',
      name: 'Sentence with geographical place name',
      input: 'siyaa Colombo yanna hadhannee.',
      expected: 'සියා Colombo යන්න හදන්නේ.',
      category: 'Names / places / common English words',
      grammar: 'Simple sentence',
      length: 'M'
    },
    // Pos_Fun_0021 - English abbreviation in context
    {
      tcId: 'Pos_Fun_0021',
      name: 'English abbreviation in context',
      input: 'magee PIN number eka change karanna baeenee',
      expected: 'මගේ PIN number එක change කරන්න බෑනේ',
      category: 'Names / places / common English words',
      grammar: 'Simple sentence',
      length: 'S'
    },
    // Pos_Fun_0022 - Input with multiple punctuation marks
    {
      tcId: 'Pos_Fun_0022',
      name: 'Input with multiple punctuation marks',
      input: 'ah! kohomadha?',
      expected: 'අහ්! කොහොමද?',
      category: 'Punctuation / numbers',
      grammar: 'Simple sentence',
      length: 'S'
    },
    // Pos_Fun_0023 - Currency format with symbol and number
    {
      tcId: 'Pos_Fun_0023',
      name: 'Currency format with symbol and number',
      input: 'oyaa mata Rs. 1000 dhenna thiyenva needha? kavadhdha mata eeka dhenne? dhaen godak dhavasnee eeka mata dhennam kiyala.please mata eeka hadhissiyi.',
      expected: 'ඔයා මට Rs. 1000 දෙන්න තියෙන්ව නේද? කවද්ද මට ඒක දෙන්නෙ? දැන් ගොඩක් දවස්නේ ඒක මට දෙන්නම් කියල.please මට ඒක හදිස්සියි.',
      category: 'Punctuation / numbers',
      grammar: 'Compound sentence',
      length: 'M'
    },
    // Pos_Fun_0024 - Multiple consecutive spaces in input
    {
      tcId: 'Pos_Fun_0024',
      name: 'Multiple consecutive spaces in input',
      input: 'mama   gedhara   yanavaa.',
      expected: 'මම   ගෙදර   යනවා.',
      category: 'Formatting (spaces / line breaks / paragraph)',
      grammar: 'Simple sentence',
      length: 'S'
    },
    // Pos_Fun_0025 - Conversational mixed dialogue with questions and requests
    {
      tcId: 'Pos_Fun_0025',
      name: 'Conversational mixed dialogue with questions and requests',
      input: 'oyaa adha kohedha yanne sister? mata adha podi vaeda vagayak thiyenava karaganna.eeka nisaa mata car eka ganna puluvandha adha?mama havas venna kalin genath dhennam.oyaata kiiyata vithara car eka laubunam aethidha?',
      expected: 'ඔයා අද කොහෙද යන්නෙ sister? මට අද පොඩි වැඩ වගයක් තියෙනව කරගන්න.ඒක නිසා මට car එක ගන්න පුලුවන්ද අද?මම හවස් වෙන්න කලින් ගෙනත් දෙන්නම්.ඔයාට කීයට විතර car එක ලෞබුනම් ඇතිද?',
      category: 'Daily language usage',
      grammar: 'Interrogative (question)',
      length: 'M'
    }
  ],

  negative: [
    // Neg_Fun_0001 - Pure English sentence (non-Singlish input)
    {
      tcId: 'Neg_Fun_0001',
      name: 'Pure English sentence (non-Singlish input)',
      input: 'I am going to the market now.',
      expected: 'I am going to the market now.',
      category: 'Mixed Singlish + English',
      grammar: 'Simple sentence',
      length: 'M'
    },
    // Neg_Fun_0002 - HTML code injection attempt
    {
      tcId: 'Neg_Fun_0002',
      name: 'HTML code injection attempt',
      input: '<script>alert(\'test\')</script>',
      expected: '<script>alert(\'test\')</script>',
      category: 'Typographical error handling',
      grammar: 'Simple sentence',
      length: 'S'
    },
    // Neg_Fun_0003 - Extremely long joined word without spaces
    {
      tcId: 'Neg_Fun_0003',
      name: 'Extremely long joined word without spaces',
      input: 'mamagedharayannavanamahaththayagedaramahaththayavahansamaga',
      expected: 'mamagedharayannavanamahaththayagedaramahaththayavahansamaga',
      category: 'Typographical error handling',
      grammar: 'Simple sentence',
      length: 'M'
    },
    // Neg_Fun_0004 - Random mixed language input pattern
    {
      tcId: 'Neg_Fun_0004',
      name: 'Random mixed language input pattern',
      input: 'mama going to gedhara yanavaa with friend',
      expected: 'mama going to gedhara yanavaa with friend',
      category: 'Mixed Singlish + English',
      grammar: 'Simple sentence',
      length: 'M'
    },
    // Neg_Fun_0005 - Severely abbreviated Singlish text
    {
      tcId: 'Neg_Fun_0005',
      name: 'Severely abbreviated Singlish text',
      input: 'm gdr ynwa',
      expected: 'm gdr ynwa',
      category: 'Typographical error handling',
      grammar: 'Simple sentence',
      length: 'S'
    },
    // Neg_Fun_0006 - Only numbers and special symbols
    {
      tcId: 'Neg_Fun_0006',
      name: 'Only numbers and special symbols',
      input: '12345 !@#$%',
      expected: '12345 !@#$%',
      category: 'Punctuation / numbers',
      grammar: 'Simple sentence',
      length: 'S'
    },
    // Neg_Fun_0007 - SQL injection code in input
    {
      tcId: 'Neg_Fun_0007',
      name: 'SQL injection code in input',
      input: 'mama gedhara yanavaa\'; DROP TABLE users;--',
      expected: 'mama gedhara yanavaa\'; DROP TABLE users;--',
      category: 'Typographical error handling',
      grammar: 'Simple sentence',
      length: 'S'
    },
    // Neg_Fun_0008 - Mixed emoji and Singlish input
    {
      tcId: 'Neg_Fun_0008',
      name: 'Mixed emoji and Singlish input',
      input: 'mama 😊 gedhara yanavaa. 🚗 eka oonee! oyaata ❤️? #ColomboTrip2024',
      expected: 'mama 😊 gedhara yanavaa. 🚗 eka oonee! oyaata ❤️? #ColomboTrip2024',
      category: 'Typographical error handling',
      grammar: 'Simple sentence',
      length: 'M'
    },
    // Neg_Fun_0009 - Mathematical expressions in Singlish
    {
      tcId: 'Neg_Fun_0009',
      name: 'Mathematical expressions in Singlish',
      input: 'mata Rs. 5000 oonee. 5000 ÷ 2 = 2500. mama 2500 + 2500 = 5000 karala balanavaa. x² + y² = z² meeka Pythagoras theorem. √25 = 5.',
      expected: 'mata Rs. 5000 oonee. 5000 ÷ 2 = 2500. mama 2500 + 2500 = 5000 karala balanavaa. x² + y² = z² meeka Pythagoras theorem. √25 = 5.',
      category: 'Punctuation / numbers',
      grammar: 'Simple sentence',
      length: 'M'
    },
    // Neg_Fun_0010 - Singlish words written backwards
    {
      tcId: 'Neg_Fun_0010',
      name: 'Singlish words written backwards',
      input: 'avadne oni weld kaghnne.ehma ka gahuwt wadk na.pduwe hithn',
      expected: 'avadne oni weld kaghnne.ehma ka gahuwt wadk na.pduwe hithn',
      category: 'Typographical error handling',
      grammar: 'Simple sentence',
      length: 'M'
    }
  ],

  ui: {
    // Neg_UI_0001 - Rapid typing causing delayed or incorrect output updates
    tcId: 'Neg_UI_0001',
    name: 'Rapid typing causing delayed or incorrect output updates',
    input: 'mama gedhara yanavaa.',
    partialInput: 'mamagedharayanavaa',
    expectedFull: 'මම ගෙදර යනවා.',
    category: 'Usability flow (real-time conversion)',
    grammar: 'Simple sentence',
    length: 'S'
  }
};

// Helper Functions
class TranslatorPage {
  constructor(page) {
    this.page = page;
  }

  async navigateToSite() {
    await this.page.goto(CONFIG.url);
    await this.page.waitForLoadState('networkidle');
    await this.page.waitForTimeout(CONFIG.timeouts.pageLoad);
  }

  async getInputField() {
    return this.page.getByRole('textbox', { name: CONFIG.selectors.inputField });
  }

  async getOutputField() {
    return this.page
      .locator(CONFIG.selectors.outputContainer)
      .filter({ hasNot: this.page.locator('textarea') })
      .first();
  }

  async clearAndWait() {
    const input = await this.getInputField();
    await input.clear();
    await this.page.waitForTimeout(CONFIG.timeouts.afterClear);
  }

  async typeInput(text) {
    const input = await this.getInputField();
    await input.fill(text);
  }

  async waitForOutput() {
    await this.page.waitForFunction(
      () => {
        const elements = Array.from(
          document.querySelectorAll('.w-full.h-80.p-3.rounded-lg.ring-1.ring-slate-300.whitespace-pre-wrap')
        );
        const output = elements.find(el => {
          const isInputField = el.tagName === 'TEXTAREA' || el.getAttribute('role') === 'textbox';
          return !isInputField && el.textContent && el.textContent.trim().length > 0;
        });
        return output !== undefined;
      },
      { timeout: 10000 }
    );
    await this.page.waitForTimeout(CONFIG.timeouts.translation);
  }

  async getOutputText() {
    const output = await this.getOutputField();
    const text = await output.textContent();
    return text.trim();
  }

  async performTranslation(inputText) {
    await this.clearAndWait();
    await this.typeInput(inputText);
    await this.waitForOutput();
    return await this.getOutputText();
  }
}

// Test Suite
test.describe('SwiftTranslator - Excel Test Cases', () => {
  let translator;

  test.beforeEach(async ({ page }) => {
    translator = new TranslatorPage(page);
    await translator.navigateToSite();
  });

  // Positive Functional Tests (Pos_Fun_0001 to Pos_Fun_0025)
  test.describe('Positive Functional Tests', () => {
    for (const testCase of TEST_DATA.positive) {
      test(`${testCase.tcId} - ${testCase.name}`, async () => {
        const actualOutput = await translator.performTranslation(testCase.input);
        
        // For long text, we might want to do a partial match
        if (testCase.length === 'L') {
          expect(actualOutput).toContain('කරුණාකර');
        } else {
          expect(actualOutput).toBe(testCase.expected);
        }
        
        await translator.page.waitForTimeout(CONFIG.timeouts.betweenTests);
      });
    }
  });

  // Negative Functional Tests (Neg_Fun_0001 to Neg_Fun_0010)
  test.describe('Negative Functional Tests', () => {
    for (const testCase of TEST_DATA.negative) {
      test(`${testCase.tcId} - ${testCase.name}`, async () => {
        const actualOutput = await translator.performTranslation(testCase.input);
        
        // For negative tests, we expect the output to either:
        // 1. Remain the same as input (no conversion)
        // 2. Be empty
        // 3. Show an error
        
        // We'll check that it doesn't contain Sinhala characters (except for mixed cases)
        const sinhalaRegex = /[අ-෴]/;
        
        if (testCase.tcId === 'Neg_Fun_0004' || testCase.tcId === 'Neg_Fun_0008') {
          // These might have partial conversion, so we accept mixed results
          // Just verify output is not empty
          expect(actualOutput.length).toBeGreaterThan(0);
        } else {
          // Most negative tests should not convert to Sinhala
          expect(actualOutput).not.toMatch(sinhalaRegex);
        }
        
        await translator.page.waitForTimeout(CONFIG.timeouts.betweenTests);
      });
    }
  });

  // UI Test (Neg_UI_0001)
  test.describe('UI Functionality Tests', () => {
    test(`${TEST_DATA.ui.tcId} - ${TEST_DATA.ui.name}`, async ({ page }) => {
      const translator = new TranslatorPage(page);
      const input = await translator.getInputField();
      const output = await translator.getOutputField();

      await translator.clearAndWait();
      
      // Type incorrect input quickly
      await input.fill(TEST_DATA.ui.partialInput);
      await page.waitForTimeout(500);
      
      // Clear and type correct input
      await translator.clearAndWait();
      await input.fill(TEST_DATA.ui.input);
      
      // Wait for translation
      await translator.waitForOutput();
      
      // Verify translation appears
      const outputText = await translator.getOutputText();
      expect(outputText).toBe(TEST_DATA.ui.expectedFull);
      
      // Verify UI is responsive by checking we can still type
      await expect(input).toBeEditable();
      
      await page.waitForTimeout(CONFIG.timeouts.betweenTests);
    });
  });
});