import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import sharp from 'sharp';

const UPLOADS_DIR = path.join(process.cwd(), 'public', 'uploads');

export async function POST(request) {
  try {
    // 1. Ensure target uploads directory exists
    if (!fs.existsSync(UPLOADS_DIR)) {
      fs.mkdirSync(UPLOADS_DIR, { recursive: true });
    }

    // 2. Parse Multipart form data
    const formData = await request.formData();
    const file = formData.get('file');

    if (!file) {
      return NextResponse.json({ error: 'No file was found in upload form.' }, { status: 400 });
    }

    // Convert file object to Buffer
    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    // Generate secure clean filename
    const uniqueId = Date.now() + '-' + Math.round(Math.random() * 1E9);
    const destFilename = `relic_${uniqueId}.webp`;
    const destFilePath = path.join(UPLOADS_DIR, destFilename);

    // 3. Optimize and Compress using sharp to WebP
    console.log(`Compressing uploaded file to WebP: ${file.name}...`);
    await sharp(buffer)
      .webp({ quality: 80 })
      .toFile(destFilePath);
    
    console.log(`Saved optimized upload to: ${destFilePath}`);

    // Return the relative secure url path
    const secureUrl = `/uploads/${destFilename}`;
    return NextResponse.json({ success: true, imageSecureUrl: secureUrl });
  } catch (error) {
    console.error('File upload process error:', error);
    return NextResponse.json({ error: 'Failed to upload and compress file. Ensure file is a valid image.' }, { status: 500 });
  }
}

