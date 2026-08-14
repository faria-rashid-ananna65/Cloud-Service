const {ImageKit} =require('@imagekit/nodejs');

const client = new ImageKit({
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY, // This is the default and can be omitted
});
async function file(buffer) {
const response = await client.files.upload({
  file: buffer.toString("base64") ,
  fileName: 'image.jpg',
})
    return response
};
module.exports= file;