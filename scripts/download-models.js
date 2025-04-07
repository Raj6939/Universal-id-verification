const fs = require('fs');
const path = require('path');
const https = require('https');

const models = [
  'tiny_face_detector_model-weights_manifest.json',
  'tiny_face_detector_model-shard1',
  'face_landmark_68_model-weights_manifest.json',
  'face_landmark_68_model-shard1'
];

const modelDir = path.join(__dirname, '../public/models');

if (!fs.existsSync(modelDir)) {
  fs.mkdirSync(modelDir, { recursive: true });
}

const downloadFile = (url, dest) => {
  return new Promise((resolve, reject) => {
    const file = fs.createWriteStream(dest);
    https.get(url, response => {
      response.pipe(file);
      file.on('finish', () => {
        file.close();
        resolve();
      });
    }).on('error', err => {
      fs.unlink(dest, () => {});
      reject(err);
    });
  });
};

const downloadModels = async () => {
  console.log('Downloading face-api.js models...');
  
  for (const model of models) {
    const url = `https://raw.githubusercontent.com/justadudewhohacks/face-api.js/master/weights/${model}`;
    const dest = path.join(modelDir, model);
    
    try {
      await downloadFile(url, dest);
      console.log(`Downloaded ${model}`);
    } catch (err) {
      console.error(`Error downloading ${model}:`, err);
    }
  }
  
  console.log('Model download complete!');
};

downloadModels(); 