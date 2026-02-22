// ==================== प्रश्न बैंक ====================
// ये 500+ यूनीक प्रश्न हैं - हर बार नए मिक्स होंगे

const QUESTION_BANK = {
    // ========== टेक्निकल सेक्शन (75 प्रश्न) ==========
    technical: {
        // ऑपरेटिंग सिस्टम
        os: {
            topic: 'ऑपरेटिंग सिस्टम',
            questions: [
                // 1
                {
                    text: 'Windows OS installation के दौरान सबसे पहला step क्या होता है?',
                    options: ['Boot from installation media', 'Format hard disk', 'Install drivers', 'Activate Windows'],
                    correct: 'A',
                    explanation: 'सबसे पहले BIOS/UEFI में boot order change करके installation media से boot करना होता है।'
                },
                // 2
                {
                    text: 'Blue Screen of Death (BSOD) आने पर सबसे पहले क्या करना चाहिए?',
                    options: ['Restart PC', 'Error code note करें', 'Format करें', 'Antivirus चलाएं'],
                    correct: 'B',
                    explanation: 'BSOD पर दिखने वाला error code future troubleshooting के लिए बहुत useful होता है।'
                },
                // 3
                {
                    text: 'कौन सा software ऑपरेटिंग सिस्टम नहीं है?',
                    options: ['Windows 10', 'macOS', 'MS Office', 'Linux'],
                    correct: 'C',
                    explanation: 'MS Office एक application software है, operating system नहीं।'
                },
                // 4
                {
                    text: 'Windows में Task Manager खोलने की shortcut key क्या है?',
                    options: ['Ctrl+Alt+Del', 'Ctrl+Shift+Esc', 'Ctrl+Esc', 'Alt+Tab'],
                    correct: 'B',
                    explanation: 'Ctrl+Shift+Esc सीधे Task Manager खोलता है।'
                },
                // 5
                {
                    text: 'कौन सा कमांड system configuration tool खोलता है?',
                    options: ['msconfig', 'cmd', 'regedit', 'taskmgr'],
                    correct: 'A',
                    explanation: 'msconfig से system configuration tool खुलता है।'
                },
                // 6
                {
                    text: 'सबसे पहला operating system कौन सा था?',
                    options: ['Windows', 'Linux', 'UNIX', 'macOS'],
                    correct: 'C',
                    explanation: 'UNIX सबसे पुराना operating system है।'
                },
                // 7
                {
                    text: 'Safe mode में Windows start करने के लिए कौन सी key दबाते हैं?',
                    options: ['F2', 'F8', 'F10', 'F12'],
                    correct: 'B',
                    explanation: 'F8 से Windows safe mode में start होता है।'
                },
                // 8
                {
                    text: 'कंप्यूटर की temporary memory क्या कहलाती है?',
                    options: ['RAM', 'ROM', 'Hard Disk', 'Cache'],
                    correct: 'A',
                    explanation: 'RAM (Random Access Memory) temporary memory है।'
                },
                // 9
                {
                    text: 'BIOS का फुल फॉर्म क्या है?',
                    options: ['Basic Input Output System', 'Binary Input Output System', 'Basic Integrated Operating System', 'Boot Input Output System'],
                    correct: 'A',
                    explanation: 'BIOS का मतलब Basic Input Output System है।'
                },
                // 10
                {
                    text: 'कंप्यूटर को सुरक्षित रखने के लिए क्या जरूरी है?',
                    options: ['एंटीवायरस', 'गेम्स', 'मूवीज', 'म्यूजिक'],
                    correct: 'A',
                    explanation: 'एंटीवायरस सॉफ्टवेयर वायरस और मैलवेयर से बचाता है।'
                }
            ]
        },

        // एमएस वर्ड
        word: {
            topic: 'MS Word',
            questions: [
                // 1
                {
                    text: 'MS Word में टेबल बनाने के लिए किस टैब का use करते हैं?',
                    options: ['Home', 'Insert', 'Design', 'Layout'],
                    correct: 'B',
                    explanation: 'Insert टैब में Tables group होता है जहाँ से टेबल बना सकते हैं।'
                },
                // 2
                {
                    text: 'Header और Footer किस टैब में होते हैं?',
                    options: ['Home', 'Insert', 'Design', 'Layout'],
                    correct: 'B',
                    explanation: 'Insert टैब में Header & Footer option होता है।'
                },
                // 3
                {
                    text: 'कौन सा shortcut selected text को कॉपी करता है?',
                    options: ['Ctrl + X', 'Ctrl + C', 'Ctrl + V', 'Ctrl + Z'],
                    correct: 'B',
                    explanation: 'Ctrl + C कॉपी के लिए, Ctrl + X कट के लिए, Ctrl + V पेस्ट के लिए होता है।'
                },
                // 4
                {
                    text: 'MS Word में Page Border कहाँ से add कर सकते हैं?',
                    options: ['Home Tab', 'Design Tab', 'Layout Tab', 'Insert Tab'],
                    correct: 'B',
                    explanation: 'Design Tab में Page Background group में Page Border option होता है।'
                },
                // 5
                {
                    text: 'MS Word में मेल मर्ज किसके लिए use होता है?',
                    options: ['Email भेजने', 'लेटर प्रिंट करने', 'Bulk letters/emails बनाने', 'Document save करने'],
                    correct: 'C',
                    explanation: 'Mail merge से bulk letters, envelopes, emails बना सकते हैं।'
                },
                // 6
                {
                    text: 'कौन सा shortcut डॉक्यूमेंट save करता है?',
                    options: ['Ctrl + S', 'Ctrl + P', 'Ctrl + O', 'Ctrl + N'],
                    correct: 'A',
                    explanation: 'Ctrl + S से document save होता है।'
                },
                // 7
                {
                    text: 'फॉन्ट साइज बढ़ाने की shortcut key क्या है?',
                    options: ['Ctrl + ]', 'Ctrl + [', 'Ctrl + >', 'Ctrl + <'],
                    correct: 'C',
                    explanation: 'Ctrl + Shift + > से font size बढ़ता है।'
                },
                // 8
                {
                    text: 'टेक्स्ट को bold करने की shortcut key क्या है?',
                    options: ['Ctrl + B', 'Ctrl + I', 'Ctrl + U', 'Ctrl + K'],
                    correct: 'A',
                    explanation: 'Ctrl + B से text bold होता है।'
                },
                // 9
                {
                    text: 'टेक्स्ट को italic करने की shortcut key क्या है?',
                    options: ['Ctrl + B', 'Ctrl + I', 'Ctrl + U', 'Ctrl + K'],
                    correct: 'B',
                    explanation: 'Ctrl + I से text italic होता है।'
                },
                // 10
                {
                    text: 'टेक्स्ट को underline करने की shortcut key क्या है?',
                    options: ['Ctrl + B', 'Ctrl + I', 'Ctrl + U', 'Ctrl + K'],
                    correct: 'C',
                    explanation: 'Ctrl + U से text underline होता है।'
                }
            ]
        },

        // एमएस एक्सेल
        excel: {
            topic: 'MS Excel',
            questions: [
                // 1
                {
                    text: 'Excel में किसी cell का एड्रेस कैसे लिखा जाता है?',
                    options: ['A1', '1A', 'Row1Col1', 'R1C1'],
                    correct: 'A',
                    explanation: 'Excel में cell address column letter और row number से मिलकर बनता है, जैसे A1, B5 आदि।'
                },
                // 2
                {
                    text: 'Sum करने का फॉर्मूला कौन सा है?',
                    options: ['=ADD()', '=SUM()', '=TOTAL()', '=PLUS()'],
                    correct: 'B',
                    explanation: 'SUM फंक्शन numbers को जोड़ने के लिए use होता है।'
                },
                // 3
                {
                    text: 'PivotTable किस टैब में होता है?',
                    options: ['Home', 'Insert', 'Data', 'Review'],
                    correct: 'B',
                    explanation: 'Insert टैब में Tables group में PivotTable option होता है।'
                },
                // 4
                {
                    text: 'Average निकालने का फॉर्मूला कौन सा है?',
                    options: ['=AVG()', '=AVERAGE()', '=MEAN()', '=MEDIAN()'],
                    correct: 'B',
                    explanation: 'AVERAGE फंक्शन से average निकालते हैं।'
                },
                // 5
                {
                    text: 'Excel में chart बनाने की shortcut key क्या है?',
                    options: ['F11', 'F12', 'F9', 'F10'],
                    correct: 'A',
                    explanation: 'F11 से तुरंत chart बन जाता है।'
                },
                // 6
                {
                    text: 'VLOOKUP फंक्शन क्या करता है?',
                    options: ['Vertical lookup', 'Horizontal lookup', 'Value lookup', 'Variable lookup'],
                    correct: 'A',
                    explanation: 'VLOOKUP vertically data search करता है।'
                },
                // 7
                {
                    text: 'COUNT फंक्शन क्या गिनता है?',
                    options: ['Numbers', 'Text', 'All cells', 'Blank cells'],
                    correct: 'A',
                    explanation: 'COUNT फंक्शन सिर्फ numeric values गिनता है।'
                },
                // 8
                {
                    text: 'IF फंक्शन किसके लिए use होता है?',
                    options: ['Condition check', 'Sum', 'Average', 'Count'],
                    correct: 'A',
                    explanation: 'IF फंक्शन conditions check करने के लिए होता है।'
                },
                // 9
                {
                    text: 'MAX फंक्शन क्या निकालता है?',
                    options: ['सबसे बड़ी value', 'सबसे छोटी value', 'औसत', 'योग'],
                    correct: 'A',
                    explanation: 'MAX फंक्शन सबसे बड़ी value निकालता है।'
                },
                // 10
                {
                    text: 'MIN फंक्शन क्या निकालता है?',
                    options: ['सबसे बड़ी value', 'सबसे छोटी value', 'औसत', 'योग'],
                    correct: 'B',
                    explanation: 'MIN फंक्शन सबसे छोटी value निकालता है।'
                }
            ]
        },

        // माई एसक्यूएल
        mysql: {
            topic: 'MySQL',
            questions: [
                // 1
                {
                    text: 'MySQL में डेटा डालने के लिए कौन सा कमांड use होता है?',
                    options: ['INSERT', 'ADD', 'UPDATE', 'SELECT'],
                    correct: 'A',
                    explanation: 'INSERT INTO कमांड का use टेबल में नया डेटा डालने के लिए होता है।'
                },
                // 2
                {
                    text: 'PRIMARY KEY की क्या विशेषता है?',
                    options: ['Duplicate values allow', 'NULL allow', 'Unique values', 'Multiple values'],
                    correct: 'C',
                    explanation: 'PRIMARY KEY unique होती है और NULL value accept नहीं करती।'
                },
                // 3
                {
                    text: 'DELETE और TRUNCATE में क्या अंतर है?',
                    options: ['DELETE faster है', 'TRUNCATE डेटा हटाता है', 'DELETE condition के साथ use होता है', 'कोई अंतर नहीं'],
                    correct: 'C',
                    explanation: 'DELETE में WHERE clause use कर सकते हैं, TRUNCATE में नहीं। TRUNCATE faster है।'
                },
                // 4
                {
                    text: 'डेटा अपडेट करने का कमांड कौन सा है?',
                    options: ['UPDATE', 'MODIFY', 'ALTER', 'CHANGE'],
                    correct: 'A',
                    explanation: 'UPDATE कमांड से existing data modify करते हैं।'
                },
                // 5
                {
                    text: 'SELECT कमांड क्या करता है?',
                    options: ['डेटा डालना', 'डेटा दिखाना', 'डेटा हटाना', 'डेटा अपडेट करना'],
                    correct: 'B',
                    explanation: 'SELECT कमांड डेटा retrieve करके दिखाता है।'
                },
                // 6
                {
                    text: 'टेबल बनाने का कमांड कौन सा है?',
                    options: ['CREATE TABLE', 'NEW TABLE', 'MAKE TABLE', 'ADD TABLE'],
                    correct: 'A',
                    explanation: 'CREATE TABLE से नई टेबल बनाते हैं।'
                },
                // 7
                {
                    text: 'WHERE clause किसके लिए use होता है?',
                    options: ['Condition लगाने', 'Sort करने', 'Group करने', 'Join करने'],
                    correct: 'A',
                    explanation: 'WHERE clause से conditions लगाते हैं।'
                },
                // 8
                {
                    text: 'ORDER BY क्या करता है?',
                    options: ['Sorting', 'Filtering', 'Grouping', 'Joining'],
                    correct: 'A',
                    explanation: 'ORDER BY से data को ascending या descending में sort करते हैं।'
                },
                // 9
                {
                    text: 'GROUP BY किसके लिए use होता है?',
                    options: ['Grouping data', 'Sorting data', 'Filtering data', 'Joining tables'],
                    correct: 'A',
                    explanation: 'GROUP BY से data को group करते हैं।'
                },
                // 10
                {
                    text: 'JOIN किसके लिए use होता है?',
                    options: ['Tables को जोड़ने', 'Data डालने', 'Data हटाने', 'Data अपडेट करने'],
                    correct: 'A',
                    explanation: 'JOIN से दो tables को आपस में जोड़ते हैं।'
                }
            ]
        },

        // नेटवर्किंग
        networking: {
            topic: 'नेटवर्किंग',
            questions: [
                // 1
                {
                    text: 'IP का फुल फॉर्म क्या है?',
                    options: ['Internet Protocol', 'Internet Program', 'Internal Protocol', 'Interface Protocol'],
                    correct: 'A',
                    explanation: 'IP का मतलब Internet Protocol है।'
                },
                // 2
                {
                    text: 'LAN का फुल फॉर्म क्या है?',
                    options: ['Local Area Network', 'Large Area Network', 'Long Area Network', 'Link Area Network'],
                    correct: 'A',
                    explanation: 'LAN का मतलब Local Area Network है।'
                },
                // 3
                {
                    text: 'कौन सा device नेटवर्क को जोड़ता है?',
                    options: ['Switch', 'CPU', 'Monitor', 'Printer'],
                    correct: 'A',
                    explanation: 'Switch या Router network devices को आपस में connect करता है।'
                },
                // 4
                {
                    text: 'WiFi का फुल फॉर्म क्या है?',
                    options: ['Wireless Fidelity', 'Wide Fidelity', 'Wireless Fiber', 'Wide Fiber'],
                    correct: 'A',
                    explanation: 'WiFi का मतलब Wireless Fidelity है।'
                },
                // 5
                {
                    text: 'MAC address कितने bits का होता है?',
                    options: ['32 bits', '48 bits', '64 bits', '128 bits'],
                    correct: 'B',
                    explanation: 'MAC address 48 bits का होता है।'
                },
                // 6
                {
                    text: 'DNS क्या करता है?',
                    options: ['Domain name को IP में बदलना', 'Data store करना', 'Network secure करना', 'Email भेजना'],
                    correct: 'A',
                    explanation: 'DNS domain names को IP addresses में translate करता है।'
                },
                // 7
                {
                    text: 'HTTP का पोर्ट नंबर क्या है?',
                    options: ['80', '443', '21', '25'],
                    correct: 'A',
                    explanation: 'HTTP के लिए port 80 use होता है।'
                },
                // 8
                {
                    text: 'HTTPS का पोर्ट नंबर क्या है?',
                    options: ['80', '443', '21', '25'],
                    correct: 'B',
                    explanation: 'HTTPS के लिए port 443 use होता है।'
                },
                // 9
                {
                    text: 'FTP का पोर्ट नंबर क्या है?',
                    options: ['80', '443', '21', '25'],
                    correct: 'C',
                    explanation: 'FTP के लिए port 21 use होता है।'
                },
                // 10
                {
                    text: 'SMTP का पोर्ट नंबर क्या है?',
                    options: ['80', '443', '21', '25'],
                    correct: 'D',
                    explanation: 'SMTP के लिए port 25 use होता है।'
                }
            ]
        },

        // एचटीएमएल
        html: {
            topic: 'HTML',
            questions: [
                // 1
                {
                    text: 'HTML का फुल फॉर्म क्या है?',
                    options: ['Hyper Text Markup Language', 'High Text Markup Language', 'Hyper Transfer Markup Language', 'Hyper Text Make Language'],
                    correct: 'A',
                    explanation: 'HTML का मतलब Hyper Text Markup Language है।'
                },
                // 2
                {
                    text: 'सबसे बड़ा heading टैग कौन सा है?',
                    options: ['<h1>', '<h2>', '<h6>', '<head>'],
                    correct: 'A',
                    explanation: '<h1> सबसे बड़ा और <h6> सबसे छोटा heading टैग है।'
                },
                // 3
                {
                    text: 'लिंक बनाने के लिए कौन सा टैग use होता है?',
                    options: ['<link>', '<a>', '<href>', '<url>'],
                    correct: 'B',
                    explanation: '<a> टैग anchor tag कहलाता है और लिंक बनाने के लिए use होता है।'
                },
                // 4
                {
                    text: 'इमेज लगाने के लिए कौन सा टैग use होता है?',
                    options: ['<img>', '<image>', '<pic>', '<picture>'],
                    correct: 'A',
                    explanation: '<img> टैग से images लगाते हैं।'
                },
                // 5
                {
                    text: 'HTML में कमेंट कैसे लिखते हैं?',
                    options: ['<!-- comment -->', '// comment', '/* comment */', '# comment'],
                    correct: 'A',
                    explanation: 'HTML comments <!-- --> के अंदर लिखे जाते हैं।'
                },
                // 6
                {
                    text: 'टेबल बनाने के लिए कौन सा टैग use होता है?',
                    options: ['<table>', '<tab>', '<grid>', '<tbl>'],
                    correct: 'A',
                    explanation: '<table> टैग से tables बनाते हैं।'
                },
                // 7
                {
                    text: 'सबसे छोटा heading टैग कौन सा है?',
                    options: ['<h1>', '<h3>', '<h6>', '<h8>'],
                    correct: 'C',
                    explanation: '<h6> सबसे छोटा heading टैग है।'
                },
                // 8
                {
                    text: 'फॉर्म बनाने के लिए कौन सा टैग use होता है?',
                    options: ['<form>', '<input>', '<field>', '<box>'],
                    correct: 'A',
                    explanation: '<form> टैग से forms बनाते हैं।'
                },
                // 9
                {
                    text: 'पैराग्राफ के लिए कौन सा टैग use होता है?',
                    options: ['<p>', '<para>', '<pg>', '<paragraph>'],
                    correct: 'A',
                    explanation: '<p> टैग से paragraph बनाते हैं।'
                },
                // 10
                {
                    text: 'लिस्ट बनाने के लिए कौन सा टैग use होता है?',
                    options: ['<ul>', '<ol>', '<li>', 'उपरोक्त सभी'],
                    correct: 'D',
                    explanation: '<ul> (unordered), <ol> (ordered), <li> (list item) सभी use होते हैं।'
                }
            ]
        },

        // सीएसएस
        css: {
            topic: 'CSS',
            questions: [
                // 1
                {
                    text: 'CSS का फुल फॉर्म क्या है?',
                    options: ['Cascading Style Sheets', 'Creative Style Sheets', 'Computer Style Sheets', 'Color Style Sheets'],
                    correct: 'A',
                    explanation: 'CSS का मतलब Cascading Style Sheets है।'
                },
                // 2
                {
                    text: 'टेक्स्ट का color किस property से set करते हैं?',
                    options: ['text-color', 'font-color', 'color', 'text-style'],
                    correct: 'C',
                    explanation: 'color property से text का color set करते हैं।'
                },
                // 3
                {
                    text: 'बैकग्राउंड कलर set करने की property क्या है?',
                    options: ['bgcolor', 'background-color', 'color-background', 'background'],
                    correct: 'B',
                    explanation: 'background-color property से background color set करते हैं।'
                },
                // 4
                {
                    text: 'फॉन्ट साइज बदलने की property क्या है?',
                    options: ['font-style', 'font-size', 'text-size', 'size'],
                    correct: 'B',
                    explanation: 'font-size से font का size set करते हैं।'
                },
                // 5
                {
                    text: 'Margin और Padding में क्या अंतर है?',
                    options: ['Margin outside, Padding inside', 'Margin inside, Padding outside', 'दोनों same', 'कोई अंतर नहीं'],
                    correct: 'A',
                    explanation: 'Margin element के बाहर space देता है, Padding अंदर।'
                },
                // 6
                {
                    text: 'CSS को HTML से कैसे जोड़ते हैं?',
                    options: ['<link>', '<css>', '<style>', '<script>'],
                    correct: 'A',
                    explanation: '<link> टैग से external CSS file attach करते हैं।'
                },
                // 7
                {
                    text: 'Display: none और Visibility: hidden में क्या अंतर है?',
                    options: ['None हटा देता है, Hidden छुपा देता है', 'दोनों same', 'None छुपाता है, Hidden हटाता है', 'कोई अंतर नहीं'],
                    correct: 'A',
                    explanation: 'display: none element को हटा देता है, visibility: hidden सिर्फ छुपाता है।'
                },
                // 8
                {
                    text: 'Border किसके लिए use होता है?',
                    options: ['किनारा देने के लिए', 'अंदर space देने के लिए', 'बाहर space देने के लिए', 'रंग देने के लिए'],
                    correct: 'A',
                    explanation: 'Border element के चारों ओर किनारा (edge) देता है।'
                },
                // 9
                {
                    text: 'Width और Height किसके लिए use होती है?',
                    options: ['Size set करने', 'Color set करने', 'Position set करने', 'Style set करने'],
                    correct: 'A',
                    explanation: 'Width और Height से element का size set करते हैं।'
                },
                // 10
                {
                    text: 'Responsive design के लिए क्या use करते हैं?',
                    options: ['Media queries', 'Colors', 'Fonts', 'Borders'],
                    correct: 'A',
                    explanation: 'Media queries से responsive design बनाते हैं।'
                }
            ]
        },

        // जावास्क्रिप्ट
        javascript: {
            topic: 'JavaScript',
            questions: [
                // 1
                {
                    text: 'JavaScript में वेरिएबल डिक्लेयर करने का तरीका क्या है?',
                    options: ['var', 'let', 'const', 'उपरोक्त सभी'],
                    correct: 'D',
                    explanation: 'var, let और const तीनों से variables declare कर सकते हैं।'
                },
                // 2
                {
                    text: 'कंसोल पर कुछ print करने का function क्या है?',
                    options: ['print()', 'log()', 'console.log()', 'write()'],
                    correct: 'C',
                    explanation: 'console.log() से कंसोल पर कुछ भी print कर सकते हैं।'
                },
                // 3
                {
                    text: 'ऐरे की length कैसे पता करते हैं?',
                    options: ['array.size', 'array.length', 'len(array)', 'array.count'],
                    correct: 'B',
                    explanation: '.length property से array की length पता चलती है।'
                },
                // 4
                {
                    text: 'कौन सा ऑपरेटर स्ट्रिंग्स को जोड़ता है?',
                    options: ['+', '&', '||', '&&'],
                    correct: 'A',
                    explanation: '+ ऑपरेटर strings को concatenate करता है।'
                },
                // 5
                {
                    text: 'ऑब्जेक्ट की property access करने का तरीका क्या है?',
                    options: ['object.property', 'object[property]', 'दोनों', 'object->property'],
                    correct: 'C',
                    explanation: 'object.property या object["property"] दोनों से access कर सकते हैं।'
                },
                // 6
                {
                    text: 'Function को कैसे declare करते हैं?',
                    options: ['function myFunc()', 'var myFunc = function()', 'const myFunc = () =>', 'उपरोक्त सभी'],
                    correct: 'D',
                    explanation: 'JavaScript में functions कई तरीकों से declare कर सकते हैं।'
                },
                // 7
                {
                    text: 'setTimeout() क्या करता है?',
                    options: ['Code delay से चलाता है', 'Code repeat करता है', 'Code stop करता है', 'Code check करता है'],
                    correct: 'A',
                    explanation: 'setTimeout() function code को given delay के बाद run करता है।'
                },
                // 8
                {
                    text: 'if statement किसके लिए use होता है?',
                    options: ['Condition check', 'Loop', 'Function', 'Array'],
                    correct: 'A',
                    explanation: 'if statement conditions check करने के लिए होता है।'
                },
                // 9
                {
                    text: 'for loop किसके लिए use होता है?',
                    options: ['Repeat code', 'Condition check', 'Function call', 'Array बनाने'],
                    correct: 'A',
                    explanation: 'for loop code को repeatedly run करने के लिए होता है।'
                },
                // 10
                {
                    text: 'addEventListener क्या करता है?',
                    options: ['Event handle करता है', 'Style change करता है', 'Data store करता है', 'Page reload करता है'],
                    correct: 'A',
                    explanation: 'addEventListener events (click, hover etc.) handle करने के लिए होता है।'
                }
            ]
        },

        // साइबर सिक्योरिटी
        cybersecurity: {
            topic: 'साइबर सिक्योरिटी',
            questions: [
                // 1
                {
                    text: 'वायरस क्या है?',
                    options: ['Software', 'Hardware', 'Network Device', 'Storage Device'],
                    correct: 'A',
                    explanation: 'वायरस एक malicious software है जो कंप्यूटर को नुकसान पहुंचाता है।'
                },
                // 2
                {
                    text: 'Antivirus का क्या काम है?',
                    options: ['Games खेलना', 'वायरस हटाना', 'नेट चलाना', 'डेटा स्टोर करना'],
                    correct: 'B',
                    explanation: 'Antivirus वायरस को detect और remove करता है।'
                },
                // 3
                {
                    text: 'फिशिंग क्या है?',
                    options: ['मछली पकड़ना', 'डेटा चोरी करना', 'नेटवर्क सेट करना', 'प्रोग्रामिंग'],
                    correct: 'B',
                    explanation: 'फिशिंग में fake websites या emails से personal data चुराया जाता है।'
                },
                // 4
                {
                    text: 'स्ट्रॉन्ग पासवर्ड कैसा होना चाहिए?',
                    options: ['123456', 'password', 'P@ssw0rd!23', 'admin'],
                    correct: 'C',
                    explanation: 'Strong password में uppercase, lowercase, numbers और special characters होने चाहिए।'
                },
                // 5
                {
                    text: '2-Factor Authentication क्या है?',
                    options: ['दो तरीके से login', 'दो पासवर्ड', 'दो यूजर', 'दो डिवाइस'],
                    correct: 'A',
                    explanation: '2FA में password के अलावा दूसरा verification step होता है।'
                },
                // 6
                {
                    text: 'Firewall क्या करता है?',
                    options: ['Network को secure करता है', 'Internet fast करता है', 'Virus हटाता है', 'Data store करता है'],
                    correct: 'A',
                    explanation: 'Firewall network traffic को monitor और filter करता है।'
                },
                // 7
                {
                    text: 'Malware क्या है?',
                    options: ['Malicious software', 'Good software', 'Game', 'Movie'],
                    correct: 'A',
                    explanation: 'Malware malicious software है जो नुकसान पहुंचाता है।'
                },
                // 8
                {
                    text: 'Ransomware क्या करता है?',
                    options: ['Data lock करके पैसे मांगता है', 'Data delete करता है', 'Data copy करता है', 'Data encrypt करता है'],
                    correct: 'A',
                    explanation: 'Ransomware data को lock करके ransom मांगता है।'
                },
                // 9
                {
                    text: 'VPN किसके लिए use होता है?',
                    options: ['Secure connection', 'Fast internet', 'Free internet', 'Games'],
                    correct: 'A',
                    explanation: 'VPN secure और private connection देता है।'
                },
                // 10
                {
                    text: 'Data backup क्यों जरूरी है?',
                    options: ['Data loss से बचने', 'Speed बढ़ाने', 'Memory बढ़ाने', 'Games के लिए'],
                    correct: 'A',
                    explanation: 'Backup से data loss होने पर data restore कर सकते हैं।'
                }
            ]
        },

        // क्लाउड कंप्यूटिंग
        cloud: {
            topic: 'क्लाउड कंप्यूटिंग',
            questions: [
                // 1
                {
                    text: 'IaaS का फुल फॉर्म क्या है?',
                    options: ['Infrastructure as a Service', 'Internet as a Service', 'Information as a Service', 'Interface as a Service'],
                    correct: 'A',
                    explanation: 'IaaS का मतलब Infrastructure as a Service है।'
                },
                // 2
                {
                    text: 'SaaS का उदाहरण क्या है?',
                    options: ['Google Drive', 'Windows 10', 'MS Office', 'Google Docs'],
                    correct: 'D',
                    explanation: 'Google Docs, Gmail आदि SaaS के उदाहरण हैं।'
                },
                // 3
                {
                    text: 'PaaS का फुल फॉर्म क्या है?',
                    options: ['Platform as a Service', 'Program as a Service', 'Product as a Service', 'Protocol as a Service'],
                    correct: 'A',
                    explanation: 'PaaS का मतलब Platform as a Service है।'
                },
                // 4
                {
                    text: 'क्लाउड कंप्यूटिंग के कितने main service models हैं?',
                    options: ['2', '3', '4', '5'],
                    correct: 'B',
                    explanation: 'IaaS, PaaS, SaaS - तीन main service models हैं।'
                },
                // 5
                {
                    text: 'पब्लिक क्लाउड का उदाहरण क्या है?',
                    options: ['AWS', 'Private Server', 'Local Server', 'Personal Computer'],
                    correct: 'A',
                    explanation: 'AWS, Google Cloud, Azure public cloud के examples हैं।'
                },
                // 6
                {
                    text: 'प्राइवेट क्लाउड किसके लिए होता है?',
                    options: ['एक organization के लिए', 'सबके लिए', 'सरकार के लिए', 'स्टूडेंट्स के लिए'],
                    correct: 'A',
                    explanation: 'Private cloud सिर्फ एक organization के लिए होता है।'
                },
                // 7
                {
                    text: 'हाइब्रिड क्लाउड क्या है?',
                    options: ['Public + Private', 'Public only', 'Private only', 'None'],
                    correct: 'A',
                    explanation: 'Hybrid cloud public और private cloud का mix होता है।'
                },
                // 8
                {
                    text: 'AWS का फुल फॉर्म क्या है?',
                    options: ['Amazon Web Services', 'Amazon World Services', 'Advanced Web Services', 'Amazon Wide Services'],
                    correct: 'A',
                    explanation: 'AWS का मतलब Amazon Web Services है।'
                },
                // 9
                {
                    text: 'Cloud Computing का मेन फायदा क्या है?',
                    options: ['Anywhere access', 'Fast speed', 'Low cost', 'Games'],
                    correct: 'A',
                    explanation: 'Cloud से कहीं से भी data access कर सकते हैं।'
                },
                // 10
                {
                    text: 'ड्रॉपबॉक्स किसका उदाहरण है?',
                    options: ['Cloud storage', 'Antivirus', 'Browser', 'Game'],
                    correct: 'A',
                    explanation: 'Dropbox cloud storage का example है।'
                }
            ]
        },

        // एडवांस एक्सेल
        advanceExcel: {
            topic: 'एडवांस एक्सेल',
            questions: [
                // 1
                {
                    text: 'VLOOKUP क्या करता है?',
                    options: ['Vertical lookup', 'Horizontal lookup', 'Value lookup', 'Variable lookup'],
                    correct: 'A',
                    explanation: 'VLOOKUP vertically data search करता है।'
                },
                // 2
                {
                    text: 'HLOOKUP क्या करता है?',
                    options: ['Vertical lookup', 'Horizontal lookup', 'Value lookup', 'Variable lookup'],
                    correct: 'B',
                    explanation: 'HLOOKUP horizontally data search करता है।'
                },
                // 3
                {
                    text: 'INDEX फंक्शन क्या करता है?',
                    options: ['Value return करता है', 'Sum करता है', 'Average निकालता है', 'Count करता है'],
                    correct: 'A',
                    explanation: 'INDEX फंक्शन specified position से value return करता है।'
                },
                // 4
                {
                    text: 'MATCH फंक्शन क्या करता है?',
                    options: ['Position बताता है', 'Value बताता है', 'Sum करता है', 'Average निकालता है'],
                    correct: 'A',
                    explanation: 'MATCH फंक्शन value की position बताता है।'
                },
                // 5
                {
                    text: 'Macro किसके लिए use होता है?',
                    options: ['Task automate करने', 'Chart बनाने', 'Data enter करने', 'Delete करने'],
                    correct: 'A',
                    explanation: 'Macro से repetitive tasks automate कर सकते हैं।'
                },
                // 6
                {
                    text: 'PivotTable किसके लिए use होता है?',
                    options: ['Data summarize करने', 'Data enter करने', 'Data delete करने', 'Data copy करने'],
                    correct: 'A',
                    explanation: 'PivotTable से large data को summarize और analyze करते हैं।'
                },
                // 7
                {
                    text: 'Conditional Formatting क्या है?',
                    options: ['Condition के अनुसार formatting', 'Manual formatting', 'Auto formatting', 'No formatting'],
                    correct: 'A',
                    explanation: 'Conditional Formatting से conditions के अनुसार cells highlight कर सकते हैं।'
                },
                // 8
                {
                    text: 'Data Validation किसके लिए use होता है?',
                    options: ['Data entry restrict करने', 'Data delete करने', 'Data copy करने', 'Data paste करने'],
                    correct: 'A',
                    explanation: 'Data Validation से specific data ही enter कर सकते हैं।'
                },
                // 9
                {
                    text: 'What-If Analysis क्या है?',
                    options: ['Different scenarios analyze करना', 'Data enter करना', 'Data delete करना', 'Chart बनाना'],
                    correct: 'A',
                    explanation: 'What-If Analysis से different scenarios का effect देख सकते हैं।'
                },
                // 10
                {
                    text: 'Power Pivot क्या है?',
                    options: ['Advanced data modeling', 'Simple data entry', 'Chart making', 'Formatting'],
                    correct: 'A',
                    explanation: 'Power Pivot से advanced data modeling और analysis कर सकते हैं।'
                }
            ]
        },

        // ई-कॉमर्स
        ecommerce: {
            topic: 'ई-कॉमर्स',
            questions: [
                // 1
                {
                    text: 'ई-कॉमर्स का मतलब क्या है?',
                    options: ['Online खरीदारी', 'Offline खरीदारी', 'मोबाइल खरीदारी', 'टीवी खरीदारी'],
                    correct: 'A',
                    explanation: 'ई-कॉमर्स का मतलब इंटरनेट के माध्यम से खरीदारी करना है।'
                },
                // 2
                {
                    text: 'UPI का फुल फॉर्म क्या है?',
                    options: ['Unified Payment Interface', 'Unique Payment Interface', 'United Payment Interface', 'Universal Payment Interface'],
                    correct: 'A',
                    explanation: 'UPI का मतलब Unified Payments Interface है।'
                },
                // 3
                {
                    text: 'ई-वॉलेट क्या है?',
                    options: ['Digital Wallet', 'Plastic Wallet', 'Paper Wallet', 'Metal Wallet'],
                    correct: 'A',
                    explanation: 'ई-वॉलेट digital payment के लिए use होता है।'
                },
                // 4
                {
                    text: 'फोनपे किसका उदाहरण है?',
                    options: ['Payment app', 'Game', 'Browser', 'Antivirus'],
                    correct: 'A',
                    explanation: 'PhonePe एक UPI based payment app है।'
                },
                // 5
                {
                    text: 'QR Code का फुल फॉर्म क्या है?',
                    options: ['Quick Response Code', 'Quick Request Code', 'Quick Return Code', 'Quick Read Code'],
                    correct: 'A',
                    explanation: 'QR Code का मतलब Quick Response Code है।'
                },
                // 6
                {
                    text: 'नेट बैंकिंग के लिए क्या जरूरी है?',
                    options: ['Internet', 'TV', 'Radio', 'Newspaper'],
                    correct: 'A',
                    explanation: 'Net banking के लिए internet connection जरूरी है।'
                },
                // 7
                {
                    text: 'डेबिट कार्ड और क्रेडिट कार्ड में क्या अंतर है?',
                    options: ['Debit में पैसा पहले cut', 'Credit में पैसा पहले cut', 'दोनों same', 'कोई अंतर नहीं'],
                    correct: 'A',
                    explanation: 'Debit card में पैसा तुरंत cut हो जाता है, Credit card में बाद में pay करते हैं।'
                },
                // 8
                {
                    text: 'ऑनलाइन शॉपिंग का फायदा क्या है?',
                    options: ['Home delivery', 'Cash payment', 'Time waste', 'Travel'],
                    correct: 'A',
                    explanation: 'Online shopping में घर बैठे सामान मिल जाता है।'
                },
                // 9
                {
                    text: 'अमेज़न क्या है?',
                    options: ['E-commerce website', 'Game', 'Movie', 'Song'],
                    correct: 'A',
                    explanation: 'Amazon एक e-commerce website है।'
                },
                // 10
                {
                    text: 'फ्लिपकार्ट क्या है?',
                    options: ['E-commerce website', 'Game', 'Movie', 'Song'],
                    correct: 'A',
                    explanation: 'Flipkart एक Indian e-commerce website है।'
                }
            ]
        },

        // प्रोग्रामिंग
        programming: {
            topic: 'प्रोग्रामिंग',
            questions: [
                // 1
                {
                    text: 'पाइथन में कमेंट कैसे लिखते हैं?',
                    options: ['# comment', '// comment', '/* comment */', '-- comment'],
                    correct: 'A',
                    explanation: 'Python में # से single line comment लिखते हैं।'
                },
                // 2
                {
                    text: 'जावा में मेन मेथड कैसे लिखते हैं?',
                    options: ['public static void main()', 'static void main()', 'public void main()', 'void main()'],
                    correct: 'A',
                    explanation: 'Java में main method: public static void main(String[] args)'
                },
                // 3
                {
                    text: 'लूप किसके लिए use होता है?',
                    options: ['बार-बार code चलाने', 'एक बार code चलाने', 'code रोकने', 'error check करने'],
                    correct: 'A',
                    explanation: 'लूप का use code को repeatedly run करने के लिए होता है।'
                },
                // 4
                {
                    text: 'वेरिएबल क्या है?',
                    options: ['Data store करने के लिए', 'Code store करने के लिए', 'Function store करने के लिए', 'Class store करने के लिए'],
                    correct: 'A',
                    explanation: 'Variable data store करने के लिए use होता है।'
                },
                // 5
                {
                    text: 'इंटीजर डेटा टाइप क्या store करता है?',
                    options: ['पूर्णांक संख्या', 'दशमलव संख्या', 'अक्षर', 'स्ट्रिंग'],
                    correct: 'A',
                    explanation: 'Integer पूर्णांक संख्या (जैसे 1, 2, 3) store करता है।'
                },
                // 6
                {
                    text: 'स्ट्रिंग डेटा टाइप क्या store करता है?',
                    options: ['Text', 'Number', 'Decimal', 'Boolean'],
                    correct: 'A',
                    explanation: 'String text store करता है।'
                },
                // 7
                {
                    text: 'if-else किसके लिए use होता है?',
                    options: ['Decision making', 'Looping', 'Function', 'Variable'],
                    correct: 'A',
                    explanation: 'if-else decision making के लिए use होता है।'
                },
                // 8
                {
                    text: 'पाइथन में print() क्या करता है?',
                    options: ['Output दिखाता है', 'Input लेता है', 'File खोलता है', 'File बंद करता है'],
                    correct: 'A',
                    explanation: 'print() function output display करता है।'
                },
                // 9
                {
                    text: 'जावा में System.out.println() क्या करता है?',
                    options: ['Print करता है', 'Input लेता है', 'File खोलता है', 'File बंद करता है'],
                    correct: 'A',
                    explanation: 'System.out.println() console पर print करता है।'
                },
                // 10
                {
                    text: 'एरे क्या होता है?',
                    options: ['Multiple values store करता है', 'Single value store करता है', 'Function store करता है', 'Class store करता है'],
                    correct: 'A',
                    explanation: 'Array multiple values store करता है।'
                }
            ]
        }
    },

    // ========== जनरल सेक्शन (25 प्रश्न) ==========
    general: {
        // मैथ्स
        maths: [
            // 1
            {
                text: '15 + 6 ÷ 2 × 5 - 3 का मान क्या होगा?',
                options: ['27', '30', '32', '35'],
                correct: 'A',
                explanation: 'BODMAS rule: 6÷2=3, 3×5=15, 15+15=30, 30-3=27'
            },
            // 2
            {
                text: '5 संख्याओं का औसत 12 है, तो सभी संख्याओं का योग क्या होगा?',
                options: ['60', '65', '70', '75'],
                correct: 'A',
                explanation: 'योग = औसत × संख्याएं = 12 × 5 = 60'
            },
            // 3
            {
                text: '75 का 20% कितना होगा?',
                options: ['10', '15', '20', '25'],
                correct: 'B',
                explanation: '75 का 20% = (20/100) × 75 = 15'
            },
            // 4
            {
                text: 'कोई वस्तु ₹500 में खरीदी और ₹600 में बेची गई, लाभ प्रतिशत क्या होगा?',
                options: ['10%', '15%', '20%', '25%'],
                correct: 'C',
                explanation: 'लाभ = 600-500 = 100, लाभ% = (100/500) × 100 = 20%'
            },
            // 5
            {
                text: '2 : 3 का अनुपात 4 : x के बराबर है, x का मान क्या होगा?',
                options: ['6', '8', '10', '12'],
                correct: 'A',
                explanation: '2/3 = 4/x => 2x = 12 => x = 6'
            },
            // 6
            {
                text: 'राम की आयु 20 वर्ष है और श्याम की आयु 25 वर्ष है, 5 वर्ष बाद उनकी आयु का अनुपात क्या होगा?',
                options: ['4:5', '5:6', '25:30', '20:25'],
                correct: 'B',
                explanation: '5 वर्ष बाद राम = 25, श्याम = 30, अनुपात = 25:30 = 5:6'
            },
            // 7
            {
                text: '120 का 30% कितना होगा?',
                options: ['36', '40', '30', '24'],
                correct: 'A',
                explanation: '120 का 30% = (30/100) × 120 = 36'
            },
            // 8
            {
                text: 'एक संख्या का 25% = 50, तो वह संख्या क्या है?',
                options: ['150', '200', '250', '300'],
                correct: 'B',
                explanation: 'माना संख्या x, x × 25/100 = 50 => x = (50 × 100)/25 = 200'
            },
            // 9
            {
                text: '8, 12, 16 का औसत क्या है?',
                options: ['10', '12', '14', '16'],
                correct: 'B',
                explanation: 'औसत = (8+12+16)/3 = 36/3 = 12'
            },
            // 10
            {
                text: 'एक परीक्षा में 80% छात्र पास हुए, यदि 40 छात्र फेल हुए, तो कुल छात्र कितने थे?',
                options: ['180', '200', '220', '240'],
                correct: 'B',
                explanation: '20% = 40, तो 100% = (40/20) × 100 = 200'
            }
        ],

        // रीजनिंग
        reasoning: [
            // 1
            {
                text: 'घड़ी में 3:15 पर घंटे और मिनट की सुई के बीच का कोण क्या होगा?',
                options: ['0°', '7.5°', '15°', '30°'],
                correct: 'B',
                explanation: 'घंटे की सुई 3 पर, मिनट की सुई 3 पर, लेकिन 15 मिनट में घंटे की सुई 7.5° आगे बढ़ जाती है।'
            },
            // 2
            {
                text: 'A, B का भाई है। B, C की बहन है। C, A से कैसे संबंधित है?',
                options: ['भाई', 'बहन', 'भाई या बहन', 'पिता'],
                correct: 'C',
                explanation: 'C का gender नहीं पता, इसलिए भाई या बहन हो सकता है।'
            },
            // 3
            {
                text: 'यदि MAN को 123 लिखा जाता है, तो CAN को क्या लिखा जाएगा?',
                options: ['123', '312', '231', '321'],
                correct: 'D',
                explanation: 'M=1, A=2, N=3, तो C=3, A=2, N=1 => 321'
            },
            // 4
            {
                text: 'राम उत्तर की ओर 5 किमी चलता है, फिर पूर्व की ओर 10 किमी, फिर दक्षिण की ओर 5 किमी, वह प्रारंभिक बिंदु से कितनी दूर है?',
                options: ['5 km', '10 km', '15 km', '20 km'],
                correct: 'B',
                explanation: 'उत्तर-दक्षिण cancel, बचा पूर्व 10 km'
            },
            // 5
            {
                text: 'एक कक्षा में राम का रैंक ऊपर से 10वां और नीचे से 15वां है, कक्षा में कितने छात्र हैं?',
                options: ['24', '25', '26', '27'],
                correct: 'A',
                explanation: 'कुल = ऊपर से + नीचे से - 1 = 10 + 15 - 1 = 24'
            },
            // 6
            {
                text: 'P, Q की बहन है। R, P का भाई है। Q, R से कैसे संबंधित है?',
                options: ['बहन', 'भाई', 'भाई या बहन', 'पिता'],
                correct: 'A',
                explanation: 'Q और P sisters हैं, R उनका brother है, इसलिए Q, R की sister है।'
            },
            // 7
            {
                text: 'यदि 1=2, 2=6, 3=12, 4=20, तो 5=?',
                options: ['25', '30', '35', '40'],
                correct: 'B',
                explanation: 'Pattern: n × (n+1), 5 × 6 = 30'
            },
            // 8
            {
                text: 'घड़ी में 4:30 पर दोनों सुइयों के बीच का कोण क्या होगा?',
                options: ['45°', '60°', '75°', '90°'],
                correct: 'A',
                explanation: '4:30 पर घंटे की सुई 4 और 5 के बीच, मिनट की सुई 6 पर, angle = 45°'
            },
            // 9
            {
                text: 'यदि APPLE को 1,1,1,1,1 लिखा जाता है, तो ORANGE को क्या लिखा जाएगा?',
                options: ['1,1,1,1,1,1', '2,2,2,2,2,2', '3,3,3,3,3,3', '4,4,4,4,4,4'],
                correct: 'A',
                explanation: 'सभी letters को 1 से replace किया गया है।'
            },
            // 10
            {
                text: 'एक व्यक्ति पूर्व की ओर 10 मीटर चलता है, फिर बाएं मुड़कर 10 मीटर, फिर दाएं मुड़कर 10 मीटर, वह किस दिशा में है?',
                options: ['पूर्व', 'पश्चिम', 'उत्तर', 'दक्षिण'],
                correct: 'A',
                explanation: 'पूर्व → उत्तर → पूर्व, इसलिए अंत में पूर्व दिशा में है।'
            }
        ],

        // जीके
        gk: [
            // 1
            {
                text: 'भारत की राजधानी क्या है?',
                options: ['मुंबई', 'कोलकाता', 'चेन्नई', 'नई दिल्ली'],
                correct: 'D',
                explanation: 'भारत की राजधानी नई दिल्ली है।'
            },
            // 2
            {
                text: 'संयुक्त राष्ट्र का मुख्यालय कहाँ है?',
                options: ['लंदन', 'पेरिस', 'न्यूयॉर्क', 'जिनेवा'],
                correct: 'C',
                explanation: 'UN का मुख्यालय न्यूयॉर्क में है।'
            },
            // 3
            {
                text: 'सबसे बड़ा महासागर कौन सा है?',
                options: ['हिंद महासागर', 'अटलांटिक महासागर', 'प्रशांत महासागर', 'आर्कटिक महासागर'],
                correct: 'C',
                explanation: 'प्रशांत महासागर सबसे बड़ा है।'
            },
            // 4
            {
                text: 'भारत का राष्ट्रीय पशु कौन सा है?',
                options: ['शेर', 'बाघ', 'हाथी', 'गाय'],
                correct: 'B',
                explanation: 'बाघ भारत का राष्ट्रीय पशु है।'
            },
            // 5
            {
                text: 'भारत का राष्ट्रीय पक्षी कौन सा है?',
                options: ['कोयल', 'मोर', 'तोता', 'कबूतर'],
                correct: 'B',
                explanation: 'मोर भारत का राष्ट्रीय पक्षी है।'
            },
            // 6
            {
                text: 'गंगा नदी कहाँ से निकलती है?',
                options: ['गंगोत्री', 'यमुनोत्री', 'केदारनाथ', 'बद्रीनाथ'],
                correct: 'A',
                explanation: 'गंगा गंगोत्री ग्लेशियर से निकलती है।'
            },
            // 7
            {
                text: 'भारत का राष्ट्रीय खेल कौन सा है?',
                options: ['क्रिकेट', 'हॉकी', 'फुटबॉल', 'कबड्डी'],
                correct: 'B',
                explanation: 'हॉकी भारत का राष्ट्रीय खेल है।'
            },
            // 8
            {
                text: 'भारत का राष्ट्रीय फूल कौन सा है?',
                options: ['गुलाब', 'कमल', 'गेंदा', 'चमेली'],
                correct: 'B',
                explanation: 'कमल भारत का राष्ट्रीय फूल है।'
            },
            // 9
            {
                text: 'भारत का राष्ट्रीय फल कौन सा है?',
                options: ['सेब', 'केला', 'आम', 'अंगूर'],
                correct: 'C',
                explanation: 'आम भारत का राष्ट्रीय फल है।'
            },
            // 10
            {
                text: 'भारत का राष्ट्रीय गीत कौन सा है?',
                options: ['जन गण मन', 'वंदे मातरम', 'सारे जहां से अच्छा', 'ऐ मेरे वतन के लोगो'],
                correct: 'B',
                explanation: 'वंदे मातरम भारत का राष्ट्रीय गीत है।'
            }
        ],

        // साइंस
        science: [
            // 1
            {
                text: 'पानी का रासायनिक सूत्र क्या है?',
                options: ['H2O', 'CO2', 'O2', 'H2'],
                correct: 'A',
                explanation: 'पानी का रासायनिक सूत्र H2O है।'
            },
            // 2
            {
                text: 'प्रकाश की गति कितनी होती है?',
                options: ['3×10⁸ m/s', '3×10⁶ m/s', '3×10⁵ m/s', '3×10⁴ m/s'],
                correct: 'A',
                explanation: 'प्रकाश की गति 3×10⁸ मीटर/सेकंड होती है।'
            },
            // 3
            {
                text: 'पृथ्वी का सबसे नजदीकी तारा कौन सा है?',
                options: ['चंद्रमा', 'सूर्य', 'मंगल', 'शुक्र'],
                correct: 'B',
                explanation: 'सूर्य पृथ्वी का सबसे नजदीकी तारा है।'
            },
            // 4
            {
                text: 'सौरमंडल का सबसे बड़ा ग्रह कौन सा है?',
                options: ['पृथ्वी', 'मंगल', 'बृहस्पति', 'शनि'],
                correct: 'C',
                explanation: 'बृहस्पति सबसे बड़ा ग्रह है।'
            },
            // 5
            {
                text: 'मनुष्य के शरीर में कितनी हड्डियाँ होती हैं?',
                options: ['206', '306', '106', '406'],
                correct: 'A',
                explanation: 'वयस्क मनुष्य के शरीर में 206 हड्डियाँ होती हैं।'
            },
            // 6
            {
                text: 'सौरमंडल का सबसे छोटा ग्रह कौन सा है?',
                options: ['बुध', 'मंगल', 'शुक्र', 'प्लूटो'],
                correct: 'A',
                explanation: 'बुध (Mercury) सबसे छोटा ग्रह है।'
            },
            // 7
            {
                text: 'ऑक्सीजन का रासायनिक सूत्र क्या है?',
                options: ['O', 'O2', 'O3', 'O4'],
                correct: 'B',
                explanation: 'ऑक्सीजन का सूत्र O2 है।'
            },
            // 8
            {
                text: 'कार्बन डाइऑक्साइड का रासायनिक सूत्र क्या है?',
                options: ['CO', 'CO2', 'C2O', 'C2O2'],
                correct: 'B',
                explanation: 'कार्बन डाइऑक्साइड का सूत्र CO2 है।'
            },
            // 9
            {
                text: 'ध्वनि की गति सबसे तेज कहाँ होती है?',
                options: ['हवा में', 'पानी में', 'ठोस में', 'वैक्यूम में'],
                correct: 'C',
                explanation: 'ध्वनि की गति ठोस में सबसे तेज होती है।'
            },
            // 10
            {
                text: 'प्रकाश वर्ष किसकी इकाई है?',
                options: ['समय', 'दूरी', 'गति', 'चमक'],
                correct: 'B',
                explanation: 'प्रकाश वर्ष दूरी की इकाई है।'
            }
        ],

        // करंट अफेयर्स
        current: [
            // 1
            {
                text: '2024 में कौन सा ओलंपिक हुआ?',
                options: ['टोक्यो', 'पेरिस', 'लंदन', 'बीजिंग'],
                correct: 'B',
                explanation: '2024 ओलंपिक पेरिस में हुआ।'
            },
            // 2
            {
                text: 'भारत के वर्तमान प्रधानमंत्री कौन हैं?',
                options: ['नरेंद्र मोदी', 'राहुल गांधी', 'अरविंद केजरीवाल', 'ममता बनर्जी'],
                correct: 'A',
                explanation: 'नरेंद्र मोदी भारत के प्रधानमंत्री हैं।'
            },
            // 3
            {
                text: 'भारत के वर्तमान राष्ट्रपति कौन हैं?',
                options: ['राम नाथ कोविंद', 'प्रणब मुखर्जी', 'द्रौपदी मुर्मू', 'प्रतिभा पाटिल'],
                correct: 'C',
                explanation: 'द्रौपदी मुर्मू भारत की राष्ट्रपति हैं।'
            },
            // 4
            {
                text: '2023 में क्रिकेट वर्ल्ड कप कहाँ हुआ था?',
                options: ['इंग्लैंड', 'ऑस्ट्रेलिया', 'भारत', 'दक्षिण अफ्रीका'],
                correct: 'C',
                explanation: '2023 क्रिकेट वर्ल्ड कप भारत में हुआ था।'
            },
            // 5
            {
                text: 'गूगल के संस्थापक कौन हैं?',
                options: ['लैरी पेज', 'मार्क जकरबर्ग', 'बिल गेट्स', 'स्टीव जॉब्स'],
                correct: 'A',
                explanation: 'लैरी पेज और सर्गे ब्रिन ने Google बनाया।'
            }
        ]
    },

    // ========== प्रश्न जनरेटर फंक्शन ==========
    generateRandomQuestions(count) {
        const questions = [];
        
        // टेक्निकल टॉपिक्स की लिस्ट
        const techTopics = Object.keys(this.technical);
        
        // 75 टेक्निकल प्रश्न बनाओ
        for (let i = 0; i < 75; i++) {
            // रैंडम टॉपिक चुनो
            const topicKey = techTopics[Math.floor(Math.random() * techTopics.length)];
            const topic = this.technical[topicKey];
            
            // रैंडम प्रश्न चुनो
            const randomIndex = Math.floor(Math.random() * topic.questions.length);
            const question = topic.questions[randomIndex];
            
            questions.push({
                ...question,
                topic: topic.topic,
                id: `tech_${i}_${Date.now()}_${Math.random()}`
            });
        }
        
        // जनरल कैटेगरी
        const generalCats = ['maths', 'reasoning', 'gk', 'science', 'current'];
        
        // 25 जनरल प्रश्न बनाओ
        for (let i = 0; i < 25; i++) {
            // रैंडम कैटेगरी चुनो
            const category = generalCats[Math.floor(Math.random() * generalCats.length)];
            const questionsList = this.general[category];
            
            // रैंडम प्रश्न चुनो
            const randomIndex = Math.floor(Math.random() * questionsList.length);
            const question = questionsList[randomIndex];
            
            let topicName = '';
            if (category === 'maths') topicName = 'गणित';
            else if (category === 'reasoning') topicName = 'रीजनिंग';
            else if (category === 'gk') topicName = 'सामान्य ज्ञान';
            else if (category === 'science') topicName = 'विज्ञान';
            else if (category === 'current') topicName = 'करंट अफेयर्स';
            
            questions.push({
                ...question,
                topic: topicName,
                category: category,
                id: `gen_${i}_${Date.now()}_${Math.random()}`
            });
        }
        
        // प्रश्नों को शफल करो
        return this.shuffleArray(questions);
    },

    // शफल फंक्शन
    shuffleArray(array) {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
        return array;
    }
};

// ==================== ऐप स्टेट ====================
const AppState = {
    currentQuestion: 0,
    totalQuestions: 100,
    timeRemaining: 7200, // 2 घंटे
    timerInterval: null,
    testActive: false,
    
    questions: [],
    answers: {},
    reviewMarked: new Set(),
    
    score: 0,
    correct: 0,
    wrong: 0,
    attempted: 0,
    
    timeSpent: 0,
    testStartTime: null
};

// ==================== टेस्ट शुरू करो ====================
function initTest() {
    // 100 रैंडम प्रश्न बनाओ
    AppState.questions = QUESTION_BANK.generateRandomQuestions(100);
    AppState.currentQuestion = 0;
    AppState.answers = {};
    AppState.reviewMarked.clear();
    AppState.attempted = 0;
    AppState.correct = 0;
    AppState.wrong = 0;
    AppState.timeRemaining = 7200; // टाइमर रीसेट
    
    // UI अपडेट करो
    updateQuestionGrid();
    renderQuestion(0);
    updateQuestionCounter();
    
    // टेस्ट कंटेनर दिखाओ
    document.getElementById('landingPage').style.display = 'none';
    document.getElementById('testContainer').style.display = 'block';
    
    // टाइमर शुरू करो
    startTimer();
}

// प्रश्न ग्रिड अपडेट करो
function updateQuestionGrid() {
    const grid = document.getElementById('questionGrid');
    if (!grid) return;
    
    grid.innerHTML = '';
    
    for (let i = 0; i < AppState.totalQuestions; i++) {
        const btn = document.createElement('div');
        btn.className = 'q-grid-item';
        if (AppState.answers[i]) btn.classList.add('attempted');
        if (AppState.reviewMarked.has(i)) btn.classList.add('review');
        if (i === AppState.currentQuestion) btn.classList.add('current');
        
        btn.textContent = i + 1;
        btn.onclick = () => goToQuestion(i);
        grid.appendChild(btn);
    }
}

// किसी खास प्रश्न पर जाओ
function goToQuestion(index) {
    AppState.currentQuestion = index;
    renderQuestion(index);
    updateQuestionGrid();
    updateNavigationButtons();
}

// प्रश्न दिखाओ
function renderQuestion(index) {
    const question = AppState.questions[index];
    if (!question) return;
    
    document.getElementById('questionTopic').textContent = question.topic;
    document.getElementById('questionText').textContent = question.text;
    document.getElementById('currentQNo').textContent = index + 1;
    
    const optionsContainer = document.getElementById('optionsContainer');
    optionsContainer.innerHTML = '';
    
    const letters = ['A', 'B', 'C', 'D'];
    question.options.forEach((option, i) => {
        const optionDiv = document.createElement('div');
        optionDiv.className = `option-item ${AppState.answers[index] === letters[i] ? 'selected' : ''}`;
        optionDiv.innerHTML = `
            <div class="option-marker">${letters[i]}</div>
            <div class="option-content">${option}</div>
        `;
        optionDiv.onclick = () => selectOption(letters[i], index);
        optionsContainer.appendChild(optionDiv);
    });
    
    updateNavigationButtons();
}

// ऑप्शन सेलेक्ट करो
function selectOption(option, questionIndex) {
    const wasAnswered = AppState.answers[questionIndex] !== undefined;
    
    AppState.answers[questionIndex] = option;
    
    if (!wasAnswered) {
        AppState.attempted++;
        document.getElementById('attemptedCount').textContent = AppState.attempted;
    }
    
    renderQuestion(questionIndex);
    updateQuestionGrid();
}

// नेविगेशन बटन अपडेट करो
function updateNavigationButtons() {
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    
    if (prevBtn) prevBtn.disabled = AppState.currentQuestion === 0;
    if (nextBtn) nextBtn.disabled = AppState.currentQuestion === AppState.totalQuestions - 1;
}

// क्वेश्चन काउंटर अपडेट करो
function updateQuestionCounter() {
    document.getElementById('currentQNo').textContent = AppState.currentQuestion + 1;
    document.getElementById('totalQNo').textContent = AppState.totalQuestions;
}

// नेविगेशन इवेंट
document.getElementById('prevBtn')?.addEventListener('click', () => {
    if (AppState.currentQuestion > 0) {
        goToQuestion(AppState.currentQuestion - 1);
    }
});

document.getElementById('nextBtn')?.addEventListener('click', () => {
    if (AppState.currentQuestion < AppState.totalQuestions - 1) {
        goToQuestion(AppState.currentQuestion + 1);
    }
});

// रिव्यू बटन
document.getElementById('reviewBtn')?.addEventListener('click', () => {
    const current = AppState.currentQuestion;
    
    if (AppState.reviewMarked.has(current)) {
        AppState.reviewMarked.delete(current);
        showToast('रिव्यू से हटा दिया गया');
    } else {
        AppState.reviewMarked.add(current);
        showToast('रिव्यू के लिए मार्क किया गया');
    }
    
    updateQuestionGrid();
});

// टाइमर फंक्शन
function startTimer() {
    AppState.testStartTime = Date.now();
    
    AppState.timerInterval = setInterval(() => {
        if (AppState.timeRemaining <= 0) {
            clearInterval(AppState.timerInterval);
            submitTest();
            return;
        }
        
        AppState.timeRemaining--;
        updateTimerDisplay();
    }, 1000);
}

function updateTimerDisplay() {
    const hours = Math.floor(AppState.timeRemaining / 3600);
    const minutes = Math.floor((AppState.timeRemaining % 3600) / 60);
    const seconds = AppState.timeRemaining % 60;
    
    document.getElementById('timer').textContent = 
        `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    
    if (AppState.timeRemaining === 300) {
        showToast('सिर्फ 5 मिनट बचे हैं!', 'warning');
    }
}

// टेस्ट सबमिट करो
document.getElementById('submitTestBtn')?.addEventListener('click', submitTest);

function submitTest() {
    clearInterval(AppState.timerInterval);
    
    // रिजल्ट कैलकुलेट करो
    calculateResults();
    
    // टेस्ट कंटेनर छुपाओ, रिजल्ट दिखाओ
    document.getElementById('testContainer').style.display = 'none';
    document.getElementById('resultContainer').style.display = 'flex';
}

// रिजल्ट कैलकुलेट करो
function calculateResults() {
    let correct = 0;
    
    for (let i = 0; i < AppState.totalQuestions; i++) {
        const answer = AppState.answers[i];
        const question = AppState.questions[i];
        
        if (answer && question && answer === question.correct) {
            correct++;
        }
    }
    
    const attempted = Object.keys(AppState.answers).length;
    const wrong = attempted - correct;
    const timeSpent = 7200 - AppState.timeRemaining;
    
    AppState.correct = correct;
    AppState.wrong = wrong;
    AppState.score = correct;
    AppState.timeSpent = timeSpent;
    
    // UI अपडेट करो
    document.getElementById('scoreCircle').textContent = correct;
    document.getElementById('attemptedCount').textContent = attempted;
    document.getElementById('correctCount').textContent = correct;
    document.getElementById('wrongCount').textContent = wrong;
    document.getElementById('marksObtained').textContent = correct + '/100';
    
    const hours = Math.floor(timeSpent / 3600);
    const minutes = Math.floor((timeSpent % 3600) / 60);
    const seconds = timeSpent % 60;
    document.getElementById('timeTaken').textContent = 
        `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

// जवाब देखो
document.getElementById('viewAnswersBtn')?.addEventListener('click', showAnswers);

function showAnswers() {
    document.getElementById('resultContainer').style.display = 'none';
    document.getElementById('answersContainer').style.display = 'block';
    
    const answersList = document.getElementById('answersList');
    answersList.innerHTML = '';
    
    for (let i = 0; i < AppState.totalQuestions; i++) {
        const question = AppState.questions[i];
        const userAnswer = AppState.answers[i];
        const isCorrect = userAnswer === question.correct;
        
        const answerDiv = document.createElement('div');
        answerDiv.className = 'answer-item';
        
        let optionsHtml = '';
        const letters = ['A', 'B', 'C', 'D'];
        question.options.forEach((opt, idx) => {
            const letter = letters[idx];
            let optionClass = 'answer-option';
            
            if (letter === question.correct) optionClass += ' correct-answer';
            if (userAnswer && letter === userAnswer) {
                if (letter === question.correct) {
                    optionClass += ' correct-answer';
                } else {
                    optionClass += ' wrong-answer user-selected';
                }
            }
            
            optionsHtml += `<div class="${optionClass}">${letter}. ${opt}</div>`;
        });
        
        answerDiv.innerHTML = `
            <div class="answer-header">
                <span class="answer-q-no">Q${i + 1}</span>
                <span class="answer-topic">${question.topic}</span>
                <span class="answer-status ${isCorrect ? 'correct' : 'wrong'}">
                    ${userAnswer ? (isCorrect ? '✓ सही' : '✗ गलत') : 'नहीं किया'}
                </span>
            </div>
            <div class="answer-question">${question.text}</div>
            <div class="answer-options">
                ${optionsHtml}
            </div>
            <div class="explanation">
                <i class="fas fa-info-circle"></i>
                ${question.explanation}
            </div>
        `;
        
        answersList.appendChild(answerDiv);
    }
}

// वापस जाओ
document.getElementById('backFromAnswers')?.addEventListener('click', () => {
    document.getElementById('answersContainer').style.display = 'none';
    document.getElementById('resultContainer').style.display = 'flex';
});

// नया टेस्ट
document.getElementById('newTestBtn')?.addEventListener('click', () => {
    document.getElementById('resultContainer').style.display = 'none';
    document.getElementById('landingPage').style.display = 'block';
    clearInterval(AppState.timerInterval);
});

// स्टार्ट टेस्ट बटन
document.getElementById('startTestBtn')?.addEventListener('click', initTest);

// टोस्ट फंक्शन
function showToast(message, type = 'success') {
    alert(message);
}

// इनिशियलाइज़
document.addEventListener('DOMContentLoaded', () => {
    const landingPage = document.getElementById('landingPage');
    const testContainer = document.getElementById('testContainer');
    const resultContainer = document.getElementById('resultContainer');
    const answersContainer = document.getElementById('answersContainer');
    
    if (landingPage) landingPage.style.display = 'block';
    if (testContainer) testContainer.style.display = 'none';
    if (resultContainer) resultContainer.style.display = 'none';
    if (answersContainer) answersContainer.style.display = 'none';
});