const fs = require('fs');

const data = JSON.parse(fs.readFileSync('postman_offers.json', 'utf8'));

function extractItems(items, prefix = '') {
  items.forEach(item => {
    if (item.item) {
      extractItems(item.item, prefix + item.name + ' > ');
    } else {
      if (item.name.includes('apply for') || item.name.includes('create club')) {
        console.log(`\n--- ${item.name} ---`);
        let url = typeof item.request.url === 'string' ? item.request.url : item.request.url?.raw;
        console.log(`URL: ${url}`);
        if (item.request.body && item.request.body.mode === 'raw') {
            console.log("Body JSON:");
            console.log(item.request.body.raw);
        } else if (item.request.body && item.request.body.mode === 'formdata') {
            console.log("Body FormData:");
            console.log(item.request.body.formdata);
        }
      }
    }
  });
}

extractItems(data.collection.item);
