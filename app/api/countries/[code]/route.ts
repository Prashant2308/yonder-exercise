import { NextRequest, NextResponse } from 'next/server';
import { getCountriesCollection } from '@/lib/mongodb';

export async function GET(
  request: NextRequest,
  { params }: { params: { code: string } }
) {
  try {
    const { code } = params;
    
    if (!code) {
      return NextResponse.json(
        { error: 'Country code is required' },
        { status: 400 }
      );
    }

    const collection = await getCountriesCollection();
    
    const country = await collection.findOne({
      $or: [
        { cca2: code.toUpperCase() },
        { cca3: code.toUpperCase() },
        { name: { $regex: `^${code}$`, $options: 'i' } }
      ]
    });

    if (!country) {
      return NextResponse.json(
        { error: 'Country not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({ country });
  } catch (error) {
    console.error('Country details API error:', error);
    return NextResponse.json(
      { error: 'Failed to get country details' },
      { status: 500 }
    );
  }
}