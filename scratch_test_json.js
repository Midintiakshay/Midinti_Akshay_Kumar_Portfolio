const https = require('https');

const url = 'https://cdn.jsdelivr.net/npm/simple-icons/data/simple-icons.json';

https.get(url, (res) => {
    let data = '';
    res.on('data', chunk => data += chunk);
    res.on('end', () => {
        try {
            const json = JSON.parse(data);
            const powerbiObj = json.icons.find(i => i.title.toLowerCase().includes('power bi') || i.title.toLowerCase().includes('powerbi'));
            const tableauObj = json.icons.find(i => i.title.toLowerCase().includes('tableau'));
            console.log('Power BI Object:', powerbiObj);
            console.log('Tableau Object:', tableauObj);
        } catch (e) {
            console.error('Parse error:', e.message);
        }
    });
}).on('error', (e) => {
    console.error('Fetch error:', e.message);
});
