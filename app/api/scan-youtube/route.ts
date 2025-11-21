import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  try {
    const { query } = await request.json()

    // Simulation de vidéos YouTube (dans une vraie app, utiliser l'API YouTube Data v3)
    const mockVideos = [
      {
        id: 'vid1',
        title: 'INTENSE Police Chase Through City Streets - Suspect Caught After 30 Minutes',
        thumbnail: 'https://picsum.photos/seed/chase1/320/180',
        channel: 'Police Activity',
        duration: '12:45',
        publishedAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
        views: '2.3M'
      },
      {
        id: 'vid2',
        title: 'High Speed Police Chase Ends in Dramatic Arrest | Dashboard Cam',
        thumbnail: 'https://picsum.photos/seed/chase2/320/180',
        channel: 'Real World Police',
        duration: '15:30',
        publishedAt: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
        views: '1.8M'
      },
      {
        id: 'vid3',
        title: 'Poursuite Policière Spectaculaire en France - Vidéo Complète',
        thumbnail: 'https://picsum.photos/seed/chase3/320/180',
        channel: 'Action Police',
        duration: '8:22',
        publishedAt: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString(),
        views: '950K'
      },
      {
        id: 'vid4',
        title: 'Wild Police Chase on Highway - Multiple Patrol Cars Involved',
        thumbnail: 'https://picsum.photos/seed/chase4/320/180',
        channel: 'PoliceChases HD',
        duration: '10:15',
        publishedAt: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(),
        views: '3.1M'
      },
      {
        id: 'vid5',
        title: 'Crazy Police Chase Compilation 2024 | Best Moments',
        thumbnail: 'https://picsum.photos/seed/chase5/320/180',
        channel: 'Chase Nation',
        duration: '18:45',
        publishedAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
        views: '5.2M'
      },
      {
        id: 'vid6',
        title: 'Police Helicopter Joins Chase - Incredible Footage',
        thumbnail: 'https://picsum.photos/seed/chase6/320/180',
        channel: 'Aerial Police',
        duration: '14:20',
        publishedAt: new Date(Date.now() - 36 * 60 * 60 * 1000).toISOString(),
        views: '1.5M'
      }
    ]

    // Simuler un délai réseau
    await new Promise(resolve => setTimeout(resolve, 1500))

    return NextResponse.json({
      success: true,
      videos: mockVideos,
      query
    })
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Erreur lors du scan' },
      { status: 500 }
    )
  }
}
