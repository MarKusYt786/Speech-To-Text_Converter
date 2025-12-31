document.addEventListener('DOMContentLoaded', function() {
    const startBtn = document.getElementById('start-btn');
    const result = document.getElementById('result');
    const languageSelector = document.getElementById('language-selector');

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();

    recognition.lang = 'en-US'; // Default to English

    recognition.onstart = function() {
        result.value = 'Listening...';
    };

    recognition.onspeechend = function() {
        recognition.stop();
        result.value = 'Stopped listening...';
    };

    recognition.onresult = function(event) {
        const transcript = event.results[0][0].transcript;
        result.value = transcript;

        const language = recognition.lang;
        switch (language) {
            case 'en-US':
                result.value += '\nResponse: Hello!';
                break;
            case 'es-ES':
                result.value += '\nRespuesta: ¡Hola!';
                break;
            case 'fr-FR':
                result.value += '\nRéponse: Bonjour!';
                break;
            // Add more cases for other languages as needed
        }
    };

    startBtn.addEventListener('click', function() {
        recognition.start();
    });

    const languages = [
        { code: 'af-ZA', name: 'Afrikaans' },
        { code: 'sq-AL', name: 'Albanian' },
        { code: 'am-ET', name: 'Amharic' },
        { code: 'ar-SA', name: 'Arabic' },
        { code: 'hy-AM', name: 'Armenian' },
        { code: 'az-AZ', name: 'Azerbaijani' },
        { code: 'eu-ES', name: 'Basque' },
        { code: 'be-BY', name: 'Belarusian' },
        { code: 'bn-BD', name: 'Bengali' },
        { code: 'bs-BA', name: 'Bosnian' },
        { code: 'bg-BG', name: 'Bulgarian' },
        { code: 'my-MM', name: 'Burmese' },
        { code: 'ca-ES', name: 'Catalan' },
        { code: 'zh-CN', name: 'Chinese (Simplified)' },
        { code: 'zh-TW', name: 'Chinese (Traditional)' },
        { code: 'hr-HR', name: 'Croatian' },
        { code: 'cs-CZ', name: 'Czech' },
        { code: 'da-DK', name: 'Danish' },
        { code: 'nl-NL', name: 'Dutch' },
        { code: 'en-US', name: 'English (United States)' },
        { code: 'en-GB', name: 'English (United Kingdom)' },
        { code: 'et-EE', name: 'Estonian' },
        { code: 'fi-FI', name: 'Finnish' },
        { code: 'fr-FR', name: 'French' },
        { code: 'gl-ES', name: 'Galician' },
        { code: 'ka-GE', name: 'Georgian' },
        { code: 'de-DE', name: 'German' },
        { code: 'el-GR', name: 'Greek' },
        { code: 'gu-IN', name: 'Gujarati' },
        { code: 'he-IL', name: 'Hebrew' },
        { code: 'hi-IN', name: 'Hindi' },
        { code: 'hu-HU', name: 'Hungarian' },
        { code: 'is-IS', name: 'Icelandic' },
        { code: 'id-ID', name: 'Indonesian' },
        { code: 'ga-IE', name: 'Irish' },
        { code: 'it-IT', name: 'Italian' },
        { code: 'ja-JP', name: 'Japanese' },
        { code: 'kn-IN', name: 'Kannada' },
        { code: 'kk-KZ', name: 'Kazakh' },
        { code: 'km-KH', name: 'Khmer' },
        { code: 'ko-KR', name: 'Korean' },
        { code: 'lo-LA', name: 'Lao' },
        { code: 'lv-LV', name: 'Latvian' },
        { code: 'lt-LT', name: 'Lithuanian' },
        { code: 'mk-MK', name: 'Macedonian' },
        { code: 'ms-MY', name: 'Malay' },
        { code: 'ml-IN', name: 'Malayalam' },
        { code: 'mt-MT', name: 'Maltese' },
        { code: 'mr-IN', name: 'Marathi' },
        { code: 'mn-MN', name: 'Mongolian' },
        { code: 'ne-NP', name: 'Nepali' },
        { code: 'no-NO', name: 'Norwegian' },
        { code: 'fa-IR', name: 'Persian' },
        { code: 'pl-PL', name: 'Polish' },
        { code: 'pt-PT', name: 'Portuguese (Portugal)' },
        { code: 'pt-BR', name: 'Portuguese (Brazil)' },
        { code: 'pa-IN', name: 'Punjabi' },
        { code: 'ro-RO', name: 'Romanian' },
        { code: 'ru-RU', name: 'Russian' },
        { code: 'sr-RS', name: 'Serbian' },
        { code: 'sk-SK', name: 'Slovak' },
        { code: 'sl-SI', name: 'Slovenian' },
        { code: 'es-ES', name: 'Spanish (Spain)' },
        { code: 'es-MX', name: 'Spanish (Mexico)' },
        { code: 'sw-KE', name: 'Swahili' },
        { code: 'sv-SE', name: 'Swedish' },
        { code: 'ta-IN', name: 'Tamil' },
        { code: 'te-IN', name: 'Telugu' },
        { code: 'th-TH', name: 'Thai' },
        { code: 'tr-TR', name: 'Turkish' },
        { code: 'uk-UA', name: 'Ukrainian' },
        { code: 'ur-PK', name: 'Urdu' },
        { code: 'vi-VN', name: 'Vietnamese' },
        { code: 'cy-GB', name: 'Welsh' },
        { code: 'xh-ZA', name: 'Xhosa' },
        { code: 'zu-ZA', name: 'Zulu' }
    ];

    languages.forEach(lang => {
        const option = document.createElement('option');
        option.value = lang.code;
        option.text = lang.name;
        languageSelector.appendChild(option);
    });

    document.body.insertBefore(languageSelector, document.getElementById('start-btn').nextSibling);

    languageSelector.addEventListener('change', function() {
        recognition.lang = this.value;
    });
});
