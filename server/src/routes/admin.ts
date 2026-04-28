import { Router, Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';

const router = Router();
const prisma = new PrismaClient();

// GET /api/admin/pricing
// Get all pricing configurations
router.get('/pricing', async (req: Request, res: Response) => {
  try {
    const pricingConfigs = await prisma.pricingConfig.findMany({
      orderBy: {
        eventType: 'asc',
      },
    });

    res.json(pricingConfigs);
  } catch (error) {
    console.error('Error fetching pricing configs:', error);
    res.status(500).json({ error: 'Failed to fetch pricing configs' });
  }
});

// GET /api/admin/pricing/:eventType
// Get pricing configuration for specific event type
router.get('/pricing/:eventType', async (req: Request, res: Response) => {
  try {
    const { eventType } = req.params;
    const config = await prisma.pricingConfig.findUnique({
      where: { eventType },
    });

    if (!config) {
      return res.status(404).json({ error: 'Pricing config not found' });
    }

    res.json(config);
  } catch (error) {
    console.error('Error fetching pricing config:', error);
    res.status(500).json({ error: 'Failed to fetch pricing config' });
  }
});

// PUT /api/admin/pricing/:eventType
// Update pricing configuration
router.put('/pricing/:eventType', async (req: Request, res: Response) => {
  try {
    const { eventType } = req.params;
    const { basePricePerGuest, seasonCoefficient } = req.body;

    const config = await prisma.pricingConfig.upsert({
      where: { eventType },
      update: {
        basePricePerGuest,
        seasonCoefficient,
      },
      create: {
        eventType,
        basePricePerGuest,
        seasonCoefficient,
      },
    });

    res.json(config);
  } catch (error) {
    console.error('Error updating pricing config:', error);
    res.status(500).json({ error: 'Failed to update pricing config' });
  }
});

// DELETE /api/admin/pricing/:eventType
// Delete pricing configuration
router.delete('/pricing/:eventType', async (req: Request, res: Response) => {
  try {
    const { eventType } = req.params;
    await prisma.pricingConfig.delete({
      where: { eventType },
    });

    res.json({ success: true });
  } catch (error) {
    console.error('Error deleting pricing config:', error);
    res.status(500).json({ error: 'Failed to delete pricing config' });
  }
});

export default router;