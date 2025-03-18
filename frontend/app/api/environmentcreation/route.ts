import { NextResponse } from 'next/server';
import fs from 'fs-extra';
import path from 'path';

export async function POST(request: Request) {
  try {
    const { sourceFolder, destinationFolder } = await request.json();

    const sourcePath = path.join(process.cwd(), sourceFolder);
    const destinationPath = path.join(process.cwd(), destinationFolder);

    if (fs.existsSync(destinationPath)) {
      return NextResponse.json(
        { error: 'Folder with that name already exists' },
        { status: 400 } // Use 400 Bad Request for validation errors
      );
    }

    console.log('Source Path:', sourcePath);
    console.log('Destination Path:', destinationPath);

    await fs.copy(sourcePath, destinationPath);

    return NextResponse.json({ message: 'Folder duplicated successfully' });
  } catch (error) {
    console.error('Error duplicating folder:', error);
    if (error instanceof Error) {
      console.error('Error Message:', error.message);
      console.error('Error Stack:', error.stack);
    }
    return NextResponse.json({ error: 'Failed to duplicate folder' }, { status: 500 });
  }
}