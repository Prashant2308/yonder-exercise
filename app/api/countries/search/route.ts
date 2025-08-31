import { NextRequest, NextResponse } from 'next/server';
import { getCountriesCollection } from '@/lib/mongodb';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const query = searchParams.get('q') || '';
    const continent = searchParams.get('continent');
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '12');
    const sortBy = searchParams.get('sortBy') || 'name';
    const sortOrder = searchParams.get('sortOrder') === 'desc' ? -1 : 1;

    const collection = await getCountriesCollection();
    
    const mongoQuery: any = {};
    
    if (continent && continent !== 'all') {
      mongoQuery.region = continent;
    }
    
    if (query.trim()) {
      mongoQuery.$or = [
        { name: { $regex: query, $options: 'i' } },
        { officialName: { $regex: query, $options: 'i' } },
        { capital: { $regex: query, $options: 'i' } },
        { region: { $regex: query, $options: 'i' } },
        { subregion: { $regex: query, $options: 'i' } }
      ];
    }

    const sortObj: any = {};
    switch (sortBy) {
      case 'capital':
        sortObj.capital = sortOrder;
        break;
      case 'currency':
        sortObj['currencies.name'] = sortOrder;
        break;
      default:
        sortObj.name = sortOrder;
    }

    const skip = (page - 1) * limit;
    const countries = await collection
      .find(mongoQuery)
      .sort(sortObj)
      .skip(skip)
      .limit(limit)
      .toArray();

    const total = await collection.countDocuments(mongoQuery);
    const totalPages = Math.ceil(total / limit);

    return NextResponse.json({
      countries,
      pagination: {
        page,
        limit,
        total,
        totalPages,
        hasNext: page < totalPages,
        hasPrev: page > 1
      }
    });
  } catch (error) {
    console.error('Search API error:', error);
    return NextResponse.json(
      { error: 'Failed to search countries' },
      { status: 500 }
    );
  }
}