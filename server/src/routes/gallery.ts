import { Router, Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';

const router = Router();
const prisma = new PrismaClient();

// GET /api/gallery
// Get gallery items with pagination and filtering
router.get('/', async (req: Request, res: Response) => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 12;
    const type = req.query.type as string;
    const featured = req.query.featured === 'true';

    const skip = (page - 1) * limit;

    // Build where clause
    const where: any = {};
    
    if (type && type !== 'all') {
      where.eventType = type;
    }
    
    if (featured) {
      where.isFeatured = true;
    }

    // Get items
    const items = await prisma.galleryItem.findMany({
      where,
      skip,
      take: limit,
      orderBy: {
        eventDate: 'desc',
      },
    });

    // Get total count for pagination
    const total = await prisma.galleryItem.count({ where });

    res.json({
      items,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error('Error fetching gallery:', error);
    res.status(500).json({ error: 'Failed to fetch gallery' });
  }
});

// GET /api/gallery/featured
// Get featured items only
router.get('/featured', async (req: Request, res: Response) => {
  try {
    const items = await prisma.galleryItem.findMany({
      where: { isFeatured: true },
      take: 6,
      orderBy: {
        eventDate: 'desc',
      },
    });

    res.json(items);
  } catch (error) {
    console.error('Error fetching featured gallery:', error);
    res.status(500).json({ error: 'Failed to fetch featured gallery' });
  }
});

// GET /api/gallery/:id
// Get single gallery item by ID
router.get('/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const item = await prisma.galleryItem.findUnique({
      where: { id: parseInt(id) },
    });

    if (!item) {
      return res.status(404).json({ error: 'Gallery item not found' });
    }

    res.json(item);
  } catch (error) {
    console.error('Error fetching gallery item:', error);
    res.status(500).json({ error: 'Failed to fetch gallery item' });
  }
});

// POST /api/gallery (admin only)
// Create new gallery item
router.post('/', async (req: Request, res: Response) => {
  try {
    const { eventType, title, guestsCount, photoUrls, eventDate, isFeatured } = req.body;

    const item = await prisma.galleryItem.create({
      data: {
        eventType,
        title,
        guestsCount,
        photoUrls,
        eventDate: new Date(eventDate),
        isFeatured: isFeatured || false,
      },
    });

    res.json(item);
  } catch (error) {
    console.error('Error creating gallery item:', error);
    res.status(500).json({ error: 'Failed to create gallery item' });
  }
});

export default router;