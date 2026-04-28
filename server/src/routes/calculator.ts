import { Router, Request, Response } from 'express';
import { calculatePriceEstimate, validateEstimateRequest } from '../services/pricing';

const router = Router();

// POST /api/calculator/estimate
// Calculate price estimate for an event
router.post('/estimate', (req: Request, res: Response) => {
  try {
    const { eventType, guestsCount, foodFormat, extras, eventDate } = req.body;

    // Validate request
    const validationError = validateEstimateRequest({
      eventType,
      guestsCount,
      foodFormat,
      extras: extras || [],
      eventDate,
    });

    if (validationError) {
      return res.status(400).json({ error: validationError });
    }

    // Calculate estimate
    const estimate = calculatePriceEstimate({
      eventType,
      guestsCount,
      foodFormat,
      extras: extras || [],
      eventDate,
    });

    res.json(estimate);
  } catch (error) {
    console.error('Estimate calculation error:', error);
    res.status(500).json({ error: 'Failed to calculate estimate' });
  }
});

export default router;