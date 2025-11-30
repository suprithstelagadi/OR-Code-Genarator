/* 
1. Use the inquirer npm package to get user input.
2. Use the qr-image npm package to turn the user entered URL into a QR code image.
3. Create a txt file to save the user input using the native fs node module.
*/
import inquirer from 'inquirer';
import fs from 'fs';
import qr from 'qr-image';

inquirer.prompt([
  { message: 'Enter a URL', name: 'url' }  // Prompt user for a URL // inquirer.prompt() is used to get user input ,,like question and answer
])
  .then((answers) => {
    const url = answers.url;
    console.log(answers);  // means it shows url we typed

    // Generate QR code
    const qr_svg = qr.image(url, { type: 'png' });    //qr.image(text , type options =png or svg type or size margin) //converts the text into qr code img
    qr_svg.pipe(fs.createWriteStream('qrcode.png'));  // use this qr code img by help of fs module we are going to write into the file stream

    // Save URL to a text file
    fs.writeFile('url.txt', url, (err) => {
      if (err) {
        console.error(err);
      } else {
        console.log('URL saved to url.txt');
      }
    });
  })
  .catch((error) => {
    if (error.isTtyError) {    //tele typewriter error
      // Prompt couldn't be rendered in the current environment
      console.error('Prompt couldn\'t be rendered in the current environment');
    } else {
      // Something else went wrong
      console.error('Something went wrong:', error);
    }
  });