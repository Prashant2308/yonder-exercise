import { NextRequest, NextResponse } from 'next/server';
import { getCountriesCollection } from '@/lib/mongodb';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const query = searchParams.get('q') || '';
    const continent = searchParams.get('continent');
    const limit = parseInt(searchParams.get('limit') || '5');

    if (!query.trim()) {
      return NextResponse.json({ suggestions: [] });
    }

    const collection = await getCountriesCollection();
    
    const mongoQuery: any = {
      $or: [
        { name: { $regex: `^${query}`, $options: 'i' } },
        { capital: { $regex: `^${query}`, $options: 'i' } }
      ]
    };
    
    if (continent && continent !== 'all') {
      mongoQuery.region = continent;
    }

    const suggestions = await collection
      .find(mongoQuery, { 
        projection: { 
          name: 1, 
          capital: 1, 
          flag: 1,
          region: 1,
          cca3: 1 
        } 
      })
      .limit(limit)
      .toArray();

    return NextResponse.json({ suggestions });
  } catch (error) {
    console.error('Suggestions API error:', error);
    return NextResponse.json(
      { error: 'Failed to get suggestions' },
      { status: 500 }
    );
  }
}