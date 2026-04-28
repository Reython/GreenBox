import { Router, Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { calculatePriceEstimate } from '../services/pricing';
import { createAmoCRMDeal } from '../services/amocrm';
import { sendTelegramNotification } from '../services/telegram';
import { sendConfirmationEmail } from '../services/email';

const router = Router();
const prisma = new PrismaClient();

// POST /api/requests/create
// Create new event request
router.post('/create', async (req: Request, res: Response) => {
  try {
    const {
      eventType,
      guestsCount,
      foodFormat,
      extras,
      eventDate,
      contactName,
      contactPhone,
      contactEmail,
      companyName,
    } = req.body;

    // Validate required fields
    if (!eventType || !guestsCount || !foodFormat || !eventDate || !contactName || !contactPhone) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    // Calculate price estimate
    const estimate = calculatePriceEstimate({
      eventType,
      guestsCount,
      foodFormat,
      extras: extras || [],
      eventDate,
    });

    // Save to database
    const request = await prisma.eventRequest.create({
      data: {
        eventType,
        guestsCount,
        foodFormat,
        extras: extras || [],
        eventDate: new Date(eventDate),
        priceMin: estimate.min,
        priceMax: estimate.max,
        contactName,
        contactPhone,
        contactEmail: contactEmail || null,
        companyName: companyName || null,
        status: 'new',
      },
    });

    // Send integrations (in parallel, don't wait)
    const requestData = {
      eventType,
      guestsCount,
      foodFormat,
      extras: extras || [],
      eventDate,
      priceMin: estimate.min,
      priceMax: estimate.max,
      contactName,
      contactPhone,
      contactEmail: contactEmail || undefined,
      companyName: companyName || undefined,
    };

    // Run integrations in parallel, don't await
    Promise.all([
      createAmoCRMDeal(requestData),
      sendTelegramNotification(requestData),
      sendConfirmationEmail(requestData),
    ]).catch(error => {
      console.error('Integration error:', error);
    });

    res.json({
      success: true,
      requestId: request.id,
      estimate: {
        min: estimate.min,
        max: estimate.max,
      },
    });
  } catch (error) {
    console.error('Request creation error:', error);
    res.status(500).json({ error: 'Failed to create request' });
  }
});

// GET /api/requests
// Get all requests (admin only - should add auth middleware)
router.get('/', async (req: Request, res: Response) => {
  try {
    const requests = await prisma.eventRequest.findMany({
      orderBy: {
        createdAt: 'desc',
      },
    });

    res.json(requests);
  } catch (error) {
    console.error('Error fetching requests:', error);
    res.status(500).json({ error: 'Failed to fetch requests' });
  }
});

// GET /api/requests/:id
// Get single request by ID
router.get('/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const request = await prisma.eventRequest.findUnique({
      where: { id: parseInt(id) },
    });

    if (!request) {
      return res.status(404).json({ error: 'Request not found' });
    }

    res.json(request);
  } catch (error) {
    console.error('Error fetching request:', error);
    res.status(500).json({ error: 'Failed to fetch request' });
  }
});

// PATCH /api/requests/:id/status
// Update request status
router.patch('/:id/status', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const request = await prisma.eventRequest.update({
      where: { id: parseInt(id) },
      data: { status },
    });

    res.json(request);
  } catch (error) {
    console.error('Error updating request status:', error);
    res.status(500).json({ error: 'Failed to update request status' });
  }
});

export default router;